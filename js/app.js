const CATEGORY_NAMES={vegetable:"野菜",meat:"肉",ball:"団子・練り物",egg_tofu:"卵・豆腐",noodle_mushroom:"麺・きのこ"};
let ingredients=[], quantities={}, activeCategory="all";
const $=id=>document.getElementById(id);
const yen=n=>"¥"+Math.round(n).toLocaleString("ja-JP");
const grams=n=>`${Math.round(n).toLocaleString("ja-JP")}g`;
async function init(){
  const res=await fetch("data/ingredients.json"); ingredients=await res.json();
  render(); renderFavorites(); updateSummary();
  $("categoryTabs").addEventListener("click",e=>{const b=e.target.closest("[data-cat]");if(!b)return;activeCategory=b.dataset.cat;document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("active",x===b));render();});
  $("searchInput").addEventListener("input",render);
  ["priceInput","minimumInput","noodleCondition","noodleWeight","freeNoodleToggle"].forEach(id=>$(id).addEventListener("input",updateSummary));
  $("freeNoodleToggle").addEventListener("change",()=>{$("noodleSettings").classList.toggle("hidden",!$("freeNoodleToggle").checked);updateSummary();});
  $("resetBtn").addEventListener("click",clearAll);$("clearBtn").addEventListener("click",clearAll);
  $("saveBtn").addEventListener("click",saveFavorite);
}
function render(){
 const q=$("searchInput").value.trim().toLowerCase();
 const list=ingredients.filter(x=>(activeCategory==="all"||x.category===activeCategory)&&(!q||x.name.toLowerCase().includes(q)));
 $("ingredientGrid").innerHTML=list.map(x=>{const n=quantities[x.id]||0;return `<article class="ingredient-card">
 <div class="food-visual"><img src="${x.image}" alt="${x.name}" loading="lazy" onerror="this.style.display='none';this.parentElement.textContent='${x.emoji}'"></div><div class="ingredient-name">${x.name}</div>
 <div class="ingredient-meta">1${x.unitLabel}・約${x.weightPerUnit}g</div>
 <div class="quantity-control"><button class="stepper" data-id="${x.id}" data-delta="-1" aria-label="${x.name}を減らす">−</button><span class="qty">${n}</span><button class="stepper plus" data-id="${x.id}" data-delta="1" aria-label="${x.name}を増やす">＋</button></div></article>`}).join("");
 $("ingredientGrid").querySelectorAll("[data-id]").forEach(b=>b.addEventListener("click",()=>{const id=b.dataset.id;quantities[id]=Math.max(0,(quantities[id]||0)+Number(b.dataset.delta));if(!quantities[id])delete quantities[id];render();updateSummary();}));
}
function calc(){
 const ingredientWeight=ingredients.reduce((s,x)=>s+(quantities[x.id]||0)*x.weightPerUnit,0);
 const pricePer100=Math.max(1,Number($("priceInput").value)||400);
 const minPrice=Math.max(0,Number($("minimumInput").value)||0);
 const base=ingredientWeight*pricePer100/100;
 const amount=ingredientWeight>0?Math.max(minPrice,base):0;
 const freeEnabled=$("freeNoodleToggle").checked;
 const condition=Math.max(0,Number($("noodleCondition").value)||0);
 const freeWeight=freeEnabled&&amount>=condition?Math.max(0,Number($("noodleWeight").value)||0):0;
 return {ingredientWeight,chargedWeight:ingredientWeight,freeWeight,totalWeight:ingredientWeight+freeWeight,amount};
}
function updateSummary(){
 const c=calc();$("ingredientWeight").innerHTML=`${Math.round(c.ingredientWeight).toLocaleString()}<small>g</small>`;
 $("priceTotal").textContent=yen(c.amount);$("chargedWeight").textContent=grams(c.chargedWeight);
 $("freeNoodleWeight").textContent=grams(c.freeWeight);$("totalWeight").textContent=grams(c.totalWeight);
 const selected=ingredients.filter(x=>quantities[x.id]>0);
 $("itemCount").textContent=`${selected.length}種類選択中`;
 $("selectedList").innerHTML=selected.length?selected.map(x=>`<div class="selected-item"><div><div class="selected-item-name">${x.emoji} ${x.name}</div><div class="selected-item-detail">${quantities[x.id]}${x.unitLabel} × ${x.weightPerUnit}g = ${quantities[x.id]*x.weightPerUnit}g</div></div><button class="remove-item" data-remove="${x.id}" aria-label="${x.name}を削除">×</button></div>`).join(""):'<p class="empty">まだ具材が選択されていません。</p>';
 $("selectedList").querySelectorAll("[data-remove]").forEach(b=>b.addEventListener("click",()=>{delete quantities[b.dataset.remove];render();updateSummary();}));
}
function clearAll(){quantities={};render();updateSummary();}
function saveFavorite(){
 const selected=Object.fromEntries(Object.entries(quantities).filter(([,v])=>v>0));
 if(!Object.keys(selected).length){alert("具材を1つ以上選択してください。");return;}
 const name=$("favoriteName").value.trim()||`お気に入り ${new Date().toLocaleDateString("ja-JP")}`;
 const favs=JSON.parse(localStorage.getItem("malatang-favorites")||"[]");
 favs.unshift({id:Date.now(),name,quantities:selected,price:Number($("priceInput").value)||400,minimum:Number($("minimumInput").value)||0});
 localStorage.setItem("malatang-favorites",JSON.stringify(favs.slice(0,30)));$("favoriteName").value="";renderFavorites();
}
function renderFavorites(){
 const favs=JSON.parse(localStorage.getItem("malatang-favorites")||"[]");
 $("favoritesList").innerHTML=favs.length?favs.map(f=>{const g=ingredients.reduce((s,x)=>s+(f.quantities[x.id]||0)*x.weightPerUnit,0);return `<div class="favorite-item"><button class="favorite-load" data-load="${f.id}"><b>${escapeHtml(f.name)}</b><small>${grams(g)} ・ ${yen(g*(f.price||400)/100)}</small></button><button class="favorite-delete" data-del="${f.id}" aria-label="削除">×</button></div>`}).join(""):'<p class="empty">保存した組み合わせはここに表示されます。</p>';
 $("favoritesList").querySelectorAll("[data-load]").forEach(b=>b.addEventListener("click",()=>{const f=favs.find(x=>x.id===Number(b.dataset.load));quantities={...f.quantities};$("priceInput").value=f.price||400;$("minimumInput").value=f.minimum||0;render();updateSummary();window.scrollTo({top:0,behavior:"smooth"});}));
 $("favoritesList").querySelectorAll("[data-del]").forEach(b=>b.addEventListener("click",()=>{localStorage.setItem("malatang-favorites",JSON.stringify(favs.filter(x=>x.id!==Number(b.dataset.del))));renderFavorites();}));
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
init().catch(err=>{console.error(err);$("ingredientGrid").textContent="具材データを読み込めませんでした。READMEの起動方法をご確認ください。";});
