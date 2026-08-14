const state = {
  step: 0,
  position: "教练开发",
  region: "LPL",
  pace: "沉浸",
  heroes: [],
  nickname: "峡谷新人",
  age: 16
};

const positions = [
  ["教练开发","🧑‍💼","从幕后开始你的峡谷生涯"],
  ["上单","▣","独自面对长线压力"],
  ["打野","♨","掌控全场节奏"],
  ["中单","◩","成为队伍核心"],
  ["下路","◧","用操作赢下团战"],
  ["辅助","✦","用视野改变比赛"]
];
const regions = [
  ["LPL","赛训密度最高"],["LCK","体系竞争严苛"],["LEC","风格开放"],
  ["LCP","跨区整合"],["LCS","商业化成熟"],["CBLOL","跳板赛区"]
];
const heroes = [
  ["卡莎","KA","AD / 后期成长"],["薇恩","VN","操作 / 单带"],
  ["女枪","MF","团战 / 爆发"],["泽丽","ZL","机动 / 输出"],
  ["大嘴","KOG","极致后期"],["厄斐琉斯","AF","武器理解"]
];

function render(){
  const s=document.getElementById("screen");
  if(state.step===0) renderHome(s);
  if(state.step===1) renderIdentity(s);
  if(state.step===2) renderHeroes(s);
  if(state.step===3) renderLife(s);
}
function header(step,title,kicker){
  return `<div class="screen"><div class="kicker">${kicker}</div><h1>${title}</h1>
  <div class="progress"><i style="width:${step===1?33:step===2?66:100}%"></i></div>`;
}
function renderHome(s){
 s.innerHTML=`<section class="hero">
   <div class="eyebrow">A LOL LIFE</div><h1>峡谷这一生</h1>
   <p>从16岁出发，写下只属于你的峡谷生涯。</p>
 </section>
 <div class="screen">
   <div class="mode-row">
    ${["沉浸|每段故事都不错过","标准|张弛有度走一生","速通|几分钟直达结局"].map((x,i)=>{let[a,b]=x.split("|");return `<div class="mode ${i===0?"selected":""}" data-mode="${a}"><b>${a}</b><span>${b}</span></div>`}).join("")}
   </div>
   <button class="btn primary full" id="start">开启生涯</button>
   <div class="link-row"><div class="link">生涯总分榜</div><div class="link">查看其他JR</div><div class="link">分享</div></div>
   <div class="footer">HUPU ESPORTS · FAN REMAKE</div>
 </div>`;
 document.querySelectorAll(".mode").forEach(el=>el.onclick=()=>{document.querySelectorAll(".mode").forEach(x=>x.classList.remove("selected"));el.classList.add("selected");state.pace=el.dataset.mode});
 document.getElementById("start").onclick=()=>{state.step=1;render()};
}
function renderIdentity(s){
 s.innerHTML=header(1,"建立身份","CREATE YOUR PLAYER")+`
 <p class="sub">昵称来自本地存档，仅用于这次生涯展示。</p>
 <div class="identity"><div class="usericon">♙</div><div><b>峡谷新人</b><small style="display:block;color:#777;margin-top:5px">游客统一名</small></div></div>
 <h2>选择赛区和位置</h2>
 <p class="sub">先定位置和赛区。位置会影响后面的题目。</p>
 <div class="grid">${positions.map(p=>`<div class="card ${state.position===p[0]?"selected":""}" data-pos="${p[0]}"><div class="icon">${p[1]}</div><strong>${p[0]}</strong><small>${p[2]}</small></div>`).join("")}</div>
 <h2>选择赛区</h2>
 <div class="grid">${regions.map(r=>`<div class="card ${state.region===r[0]?"selected":""}" data-region="${r[0]}"><strong>${r[0]}</strong><small>${r[1]}</small></div>`).join("")}</div>
 <h2>生涯节奏</h2>
 <div class="mode-row">${["沉浸|每段故事都不错过","标准|张弛有度走一生","速通|几分钟直达结局"].map(x=>{let[a,b]=x.split("|");return `<div class="mode ${state.pace===a?"selected":""}" data-pace="${a}"><b>${a}</b><span>${b}</span></div>`}).join("")}</div>
 <button class="btn primary full" id="next">继续</button>
 <div class="footer">HUPU ESPORTS · FAN REMAKE</div></div>`;
 document.querySelectorAll("[data-pos]").forEach(el=>el.onclick=()=>{state.position=el.dataset.pos;render()});
 document.querySelectorAll("[data-region]").forEach(el=>el.onclick=()=>{state.region=el.dataset.region;render()});
 document.querySelectorAll("[data-pace]").forEach(el=>el.onclick=()=>{state.pace=el.dataset.pace;render()});
 document.getElementById("next").onclick=()=>{state.step=2;render()};
}
function renderHeroes(s){
 s.innerHTML=header(2,"招牌英雄","CREATE YOUR PLAYER")+`
 <p class="sub">选择三名招牌英雄。生涯中还能通过版本、训练和转位置扩展英雄池。</p>
 <div class="grid">${heroes.map(h=>`<div class="card hero-card ${state.heroes.includes(h[0])?"selected":""}" data-hero="${h[0]}"><div class="avatar">${h[1]}</div><strong>${h[0]}</strong><small>${h[2]}</small></div>`).join("")}</div>
 <p class="sub" style="margin-top:18px">已选 ${state.heroes.length} / 3</p>
 <div class="actions"><button class="btn" id="back">返回</button><button class="btn primary" id="continue" ${state.heroes.length!==3?"disabled":""}>继续</button></div>
 <div class="footer">HUPU ESPORTS · FAN REMAKE</div></div>`;
 document.querySelectorAll("[data-hero]").forEach(el=>el.onclick=()=>{
   const h=el.dataset.hero;
   if(state.heroes.includes(h)) state.heroes=state.heroes.filter(x=>x!==h);
   else if(state.heroes.length<3) state.heroes.push(h);
   render();
 });
 document.getElementById("back").onclick=()=>{state.step=1;render()};
 document.getElementById("continue").onclick=()=>{state.step=3;render()};
}
function renderLife(s){
 const score=65+state.heroes.length*7+(state.region==="LPL"?5:0);
 s.innerHTML=`<div class="screen">
 <div class="kicker">YOUR CAREER</div><h1>生涯已开启</h1>
 <div class="notice">16岁 · ${state.region} · ${state.position}<br>你的第一章，从今天开始。</div>
 <div class="stats"><div class="stat"><b>${score}</b><span>初始潜力</span></div><div class="stat"><b>72</b><span>操作</span></div><div class="stat"><b>68</b><span>意识</span></div><div class="stat"><b>80</b><span>心态</span></div></div>
 <h2>你的招牌英雄</h2><div class="grid">${state.heroes.map(h=>`<div class="card hero-card selected"><div class="avatar">${heroes.find(x=>x[0]===h)[1]}</div><strong>${h}</strong></div>`).join("")}</div>
 <button class="btn primary full" id="event">进入人生第一章</button>
 <button class="btn full" id="restart">重新开始</button>
 <div class="footer">非官方同人重制 · 仅供学习与娱乐</div></div>`;
 document.getElementById("event").onclick=()=>alert("第一章原型已准备好。下一步可以继续加入真实的事件、属性、对局与结局系统。");
 document.getElementById("restart").onclick=()=>{Object.assign(state,{step:0,position:"教练开发",region:"LPL",pace:"沉浸",heroes:[]});render()};
}
render();
