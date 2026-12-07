/* 下層ページ共通：見学候補リスト（TOPと同じ保存先を共有）／ヘッダー・フッター／英字の見出し */
(function(){
var KEY="prcs_visit_list",AREAS={p1:"横浜",p2:"横浜",p3:"川崎",p4:"町田",p5:"湘南",p6:"湘南"},mem=[];
var PR=window.PR={ids:Object.keys(AREAS),area:AREAS,
 get:function(){var a;try{a=JSON.parse(localStorage.getItem(KEY)||"[]")}catch(e){a=mem}return a.filter(function(x){return AREAS[x]})},
 set:function(a){mem=a;try{localStorage.setItem(KEY,JSON.stringify(a))}catch(e){}PR.sync()},
 has:function(id){return PR.get().indexOf(id)>-1},
 toggle:function(id){var a=PR.get(),i=a.indexOf(id);if(i>-1)a.splice(i,1);else a.push(id);PR.set(a)},
 name:function(id){return "物件 "+id.slice(1).padStart(2,"0")+"（"+AREAS[id]+"エリア）"},
 sync:function(){var n=PR.get().length;
  [].forEach.call(document.querySelectorAll(".cnt"),function(e){e.textContent="("+n+")"});
  [].forEach.call(document.querySelectorAll(".vn"),function(e){e.textContent=n});
  var v=document.getElementById("vbar");if(v)v.classList.toggle("show",n>0&&v.getAttribute("data-on")!=="0");
  var h=document.getElementById("hvisit");if(h)h.setAttribute("href",n>0?"visit.html":"list.html");
  document.dispatchEvent(new Event("pr:change"))}};
var hd='<header class="hd"><div class="wrap"><a class="logo" href="index.html" aria-label="いい家みつかるプレシャスワン"><img src="logo.jpg" alt="いい家みつかるプレシャスワン"></a><nav class="nav" aria-label="メインメニュー"><a href="index.html#select">厳選物件</a><a href="index.html#reason">選ばれる理由</a><a href="index.html#consult">住まいの相談</a><a href="index.html#shop">店舗・アクセス</a></nav><div class="hb"><a class="btn fill" id="hvisit" href="list.html">見学予約 <span class="cnt">(0)</span></a><a class="btn" href="reserve.html">来店予約</a><a class="btn tel" href="tel:0120054410">電話相談</a></div></div></header>';
var ft='<footer class="ft"><div class="wrap"><b>いい家みつかるプレシャスワン株式会社</b><p>〒224-0003 神奈川県横浜市都筑区中川中央1丁目31-1 モザイクモール港北4F<br>センター北駅（横浜市営地下鉄ブルーライン）徒歩2分<br>営業時間：10:00〜20:00／定休日なし<br>フリーダイヤル：<a href="tel:0120054410">0120-054-410</a><br>宅地建物取引業免許：神奈川県知事 (2) 第30515号</p><div class="links"><a href="https://www.prcs-one.com/" target="_blank" rel="noopener">公式サイト ↗</a><a href="index.html">TOPページ</a><a href="list.html">厳選物件一覧</a></div></div></footer><div class="vbar" id="vbar"><span>見学候補<b class="vn">0</b>件</span><a href="visit.html">見学予約へ進む</a></div>';
function fit(){[].forEach.call(document.querySelectorAll(".wm"),function(e){var p=e.parentNode,t=p.clientWidth*parseFloat(e.getAttribute("data-w")||1);e.style.fontSize="100px";var w=e.getBoundingClientRect().width;if(w>0){e.style.fontSize=(100*t/w)+"px";var h=e.getBoundingClientRect().height;p.style.paddingTop=(24+h*.82)+"px"}})}
function boot(){var a=document.getElementById("hdr");if(a)a.outerHTML=hd;var b=document.getElementById("ftr");if(b)b.outerHTML=ft;PR.sync();fit();window.addEventListener("resize",fit);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit)}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();
})();
