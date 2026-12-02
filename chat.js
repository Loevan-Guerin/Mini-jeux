/* Tchat partagé : à inclure dans chaque jeu avec <script src="chat.js"></script> puis Chat.init({me,opp,name,game,label,card}) */
(function(){
var SB="https://vrmrlvqojncpfdpadcfv.supabase.co",KEY="sb_publishable_K9AoHaNPFchqkPJs3RE-Eg_anFKpYgr",O=null,E=null,T=0,open=false,seen=0,maxId=0;
function api(p,o){o=o||{};o.headers=Object.assign({apikey:KEY,"Content-Type":"application/json"},o.headers||{});return fetch(SB+"/rest/v1/"+p,o).then(function(r){if(!r.ok)throw 0;return r.text()}).then(function(t){return t?JSON.parse(t):[]})}
function esc(t){return String(t==null?"":t).replace(/&/g,"&amp;").replace(/</g,"&lt;")}
var NAMES={bataille:"Bataille navale remix",puissance:"Puissance 4",draw:"Draw my drawing",paires:"Trouve les paires",quiest:"Qui est-ce ?",balls:"Balls Family"};
var st=document.createElement("style");st.textContent="#chat{position:fixed;left:0;right:0;bottom:0;z-index:60;font-family:system-ui,-apple-system,sans-serif;max-width:560px;margin:0 auto}#chat .bar{height:48px;box-sizing:content-box;padding:0 14px env(safe-area-inset-bottom,0px);background:#717171;border-top:4px solid #9a9a9a;color:#bdbdbd;font:900 22px/48px 'Arial Black',Impact,sans-serif;letter-spacing:.06em;cursor:pointer;display:flex;justify-content:space-between;align-items:center}#chat .bar b{background:#e0352b;color:#fff;border-radius:12px;min-width:22px;height:22px;line-height:22px;text-align:center;font:700 13px/22px system-ui;padding:0 6px}#chat .pn{display:none;flex-direction:column;background:#17181b;color:#fff;height:58vh;max-height:520px}#chat.open .pn{display:flex}#chat.open .bar{display:none}#chat .hd{display:flex;justify-content:space-between;align-items:center;padding:10px 14px;border-bottom:1px solid #2c2e33;font-weight:700}#chat .hd button{background:none;border:0;color:#fff;font-size:20px;cursor:pointer}#chat .ms{flex:1;overflow:auto;display:flex;flex-direction:column;padding:6px 0}#chat .m{max-width:75%;padding:8px 12px;border-radius:16px;margin:3px 10px;background:#2a2c31;align-self:flex-start;word-break:break-word}#chat .m.me{background:#1b8cff;align-self:flex-end}#chat .g{align-self:center;border:2px solid #d9b26a;border-radius:10px;padding:6px 14px;margin:8px;font-size:14px}#chat .in{display:flex;gap:8px;padding:8px 10px calc(8px + env(safe-area-inset-bottom,0px));border-top:1px solid #2c2e33}#chat .in input{flex:1;min-width:0;border:0;border-radius:18px;background:#2a2c31;color:#fff;padding:10px 14px;font:inherit;font-size:16px}#chat .in button{border:0;border-radius:18px;background:#1b8cff;color:#fff;padding:0 16px;font:inherit;font-weight:700;cursor:pointer}";
document.head.appendChild(st);
function load(){if(!O)return;var a=encodeURIComponent(O.me),b=encodeURIComponent(O.opp);
 api("messages?select=id,from_user,body,game&or=(and(from_user.eq."+a+",to_user.eq."+b+"),and(from_user.eq."+b+",to_user.eq."+a+"))&order=created_at&limit=100").then(function(r){if(!E)return;
  var ms=E.querySelector(".ms");ms.innerHTML=r.map(function(m){return m.game?'<div class="g">🎮 '+esc(NAMES[m.game]||m.game)+'</div>':'<div class="m'+(m.from_user==O.me?" me":"")+'">'+esc(m.body)+'</div>'}).join("");ms.scrollTop=ms.scrollHeight;
  maxId=r.reduce(function(x,m){return Math.max(x,m.id)},0);var un=r.filter(function(m){return m.from_user!=O.me&&m.id>seen}).length;
  if(open){seen=maxId;try{localStorage.setItem("chat-seen-"+O.opp,seen)}catch(e){}un=0}
  var bd=E.querySelector(".bar b");if(bd){bd.textContent=un;bd.style.display=un?"block":"none"}}).catch(function(){})}
function send(){var i=E.querySelector("input"),t=i.value.trim();if(!t)return;i.value="";api("messages",{method:"POST",headers:{Prefer:"return=minimal"},body:JSON.stringify({from_user:O.me,to_user:O.opp,body:t})}).then(load).catch(function(){})}
window.Chat={
 init:function(o){if(E&&O&&O.opp==o.opp){O=o;return}this.hide();O=o;try{seen=+localStorage.getItem("chat-seen-"+o.opp)||0}catch(e){seen=0}
  E=document.createElement("div");E.id="chat";E.innerHTML='<div class="bar"><span>TCHAT…</span><b style="display:none">0</b></div><div class="pn"><div class="hd"><span>'+esc(o.name||o.opp)+'</span><button aria-label="Fermer">▾</button></div><div class="ms"></div><div class="in"><input type="text" placeholder="Message" maxlength="300"><button>Envoyer</button></div></div>';
  document.body.appendChild(E);
  E.querySelector(".bar").onclick=function(){open=true;E.classList.add("open");load();setTimeout(function(){E.querySelector("input").focus()},50)};
  E.querySelector(".hd button").onclick=function(){open=false;E.classList.remove("open")};
  E.querySelector(".in button").onclick=send;E.querySelector("input").onkeydown=function(e){if(e.key=="Enter")send()};
  if(o.card&&o.game){var k="chat-card-"+o.card,done=false;try{done=localStorage.getItem(k)}catch(e){}if(!done){api("messages",{method:"POST",headers:{Prefer:"return=minimal"},body:JSON.stringify({from_user:o.me,to_user:o.opp,game:o.game})}).then(function(){try{localStorage.setItem(k,"1")}catch(e){}}).catch(function(){})}}
  load();T=setInterval(load,3500)},
 hide:function(){clearInterval(T);if(E){E.remove();E=null}O=null;open=false}
};
})();
