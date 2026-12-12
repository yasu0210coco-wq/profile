const screen = document.querySelector('#night-screen');
const back = document.querySelector('.depth-back');
const middle = document.querySelector('.depth-middle');
const front = document.querySelector('.depth-front');
const cold = document.querySelector('.tone-cold');
const warm = document.querySelector('.tone-warm');
const firstLabel = document.querySelector('#shot-index');
const nextLabel = document.querySelector('#scene-index');
const play = document.querySelector('#play-camera');
const begin = document.querySelector('#begin-scene');
const controls = document.querySelector('#night-controls');
const cue = document.querySelector('#night-cue');
const reading = document.querySelector('#reading');
const orb = document.querySelector('#night-orb');
const choices = [...document.querySelectorAll('[data-trail]')];
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const DURATION = 7200;
const desc = {
  ridge:'稜線から来た青白い光が、ランタンに宿った。',
  nebula:'紫の星雲から、弧を描く光がランタンに降りた。',
  shore:'遠い岸辺から、緑の光が波打ちながら届いた。',
};
const paths = Object.fromEntries(Object.keys(desc).map(k => [k,document.querySelector('#trace-'+k)]));
const lengths = Object.fromEntries(Object.entries(paths).map(([k,p])=>[k,p.getTotalLength()]));
const eased = p => (1-Math.cos(Math.PI*p))/2;
const lerp = (a,b,p) => a+(b-a)*p;
const clamp = x => Math.min(1,Math.max(0,x));
const move = (el,x,y,s) => {el.style.transform=`translate(${x.toFixed(3)}%, ${y.toFixed(3)}%) scale(${s.toFixed(4)})`;};
let cameraFrame=0, trailFrame=0, phase='idle', selected=null;
let sceneW=0,sceneH=0,trailProgress=0;
function measure(){
  sceneW=screen.clientWidth;sceneH=screen.clientHeight;
  if(selected&&phase==='scene')placeOrb(selected,trailProgress,Number(orb.style.opacity)||0);
}
new ResizeObserver(measure).observe(screen);
function stageProgress(p,inChapter=false){
  const k=eased(p), breath=Math.sin(Math.PI*k);
  // Same shot, same direction. The nearest plane travels nearly four times farther.
  move(back,lerp(2.2,0,k),lerp(1,0,k),lerp(1.12,1,k)+breath*.048);
  move(middle,lerp(4.5,0,k),lerp(2.8,0,k),lerp(1.18,1,k)+breath*.067);
  move(front,lerp(8.5,0,k),lerp(4.2,0,k),lerp(1.27,1,k)+breath*.104);
  cold.style.opacity=String(lerp(1,.19,k));
  warm.style.opacity=String(lerp(.32,1,k));
  firstLabel.style.opacity=inChapter?'0':String(1-eased(clamp((p-.72)/.28))*.7);
  nextLabel.style.opacity=inChapter?'1':'0';
}
function resetLight(){
  cancelAnimationFrame(trailFrame);selected=null;orb.style.opacity='0';
  for(const k of Object.keys(paths))paths[k].style.opacity='0';
  choices.forEach(b=>b.setAttribute('aria-pressed','false'));
  reading.textContent='まだランタンは静かです。';
}
function finish(){
  cancelAnimationFrame(cameraFrame);stageProgress(1);
  phase='ready';screen.classList.remove('is-moving');play.disabled=false;play.textContent='もう一度再生';
  begin.textContent='続きを体験する';
  cue.textContent='同じ画のまま、光を呼ぶ体験へ。';
}
function animateCamera(){
  cancelAnimationFrame(cameraFrame); resetLight();
  controls.hidden=true;begin.setAttribute('aria-expanded','false');begin.disabled=false;
  if(reduce.matches){finish();return;}
  phase='playing';screen.classList.add('is-moving');play.disabled=true;play.textContent='再生中';
  begin.textContent='体験へ進む';cue.textContent='約7秒の連続したカメラ移動';
  stageProgress(0);const start=performance.now();
  const draw=t=>{
    const p=clamp((t-start)/DURATION);stageProgress(p);
    if(p<1)cameraFrame=requestAnimationFrame(draw);else finish();
  };
  cameraFrame=requestAnimationFrame(draw);
}
function openScene(){
  cancelAnimationFrame(cameraFrame);resetLight();phase='scene';screen.classList.remove('is-moving');
  stageProgress(1,true);controls.hidden=false;begin.setAttribute('aria-expanded','true');
  begin.disabled=true;play.disabled=false;play.textContent='短編を再生';
  cue.textContent='ランタンに光を呼んでみてください。';
  choices[0].focus({preventScroll:true});
}
function placeOrb(key,p,alpha){
  trailProgress=p;
  const q=paths[key].getPointAtLength(lengths[key]*p);
  // Position is independent of the image sizes and writes only a composited transform.
  orb.style.transform=`translate(${(q.x/1000*sceneW).toFixed(2)}px,${(q.y/500*sceneH).toFixed(2)}px) translate(-50%,-50%) scale(${lerp(.47,1.06,p).toFixed(3)})`;
  orb.style.opacity=String(alpha);
}
function route(key){
  cancelAnimationFrame(trailFrame);selected=key;
  for(const k of Object.keys(paths))paths[k].style.opacity='0';
  choices.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.trail===key)));
  if(reduce.matches){paths[key].style.opacity='.61';placeOrb(key,1,.68);reading.textContent=desc[key];return;}
  reading.textContent='光がランタンに近づいてくる。';const start=performance.now();
  const draw=t=>{
    const time=t-start, p=clamp(time/1600);
    paths[key].style.opacity=String(.68*eased(clamp(time/1000))*(1-.5*clamp((time-1670)/600)));
    placeOrb(key,eased(p),.79*eased(clamp(time/230))*(1-.3*clamp((time-1660)/570)));
    if(time<2250)trailFrame=requestAnimationFrame(draw);else reading.textContent=desc[key];
  };
  trailFrame=requestAnimationFrame(draw);
}
play.addEventListener('click',animateCamera);
begin.addEventListener('click',openScene);
choices.forEach(btn=>btn.addEventListener('click',()=>route(btn.dataset.trail)));
reduce.addEventListener('change',()=>{if(phase==='playing')finish();else if(phase==='idle')stageProgress(reduce.matches?1:0);if(phase==='scene'&&selected)route(selected);});
stageProgress(reduce.matches?1:0);
