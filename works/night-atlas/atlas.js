const film = document.getElementById("night-film");
const continuation = document.getElementById("night-continuation");
const controls = document.getElementById("night-controls");
const begin = document.getElementById("begin-scene");
const cue = document.getElementById("night-cue");
const back = document.getElementById("back-to-film");
const reading = document.getElementById("reading");
const canvas = document.getElementById("night-light");
const ctx = canvas.getContext("2d");
const choices = [...document.querySelectorAll("[data-trail]")];
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const dest = [0.5427, 0.3813]; // Lantern center in the final frame, canvas and image share an aspect ratio.
const trails = {
    ridge: { color: "150, 221, 255", start: [.012,.045], c1:[.22,.03],c2:[.49,.12],wave:.018,cycles:1.2,
        name: "稜線から流れてきた青白い光が、ランタンの中に宿った。" },
    nebula: { color: "226, 188, 255", start:[.95,.042],c1:[.80,-.04],c2:[.63,.04],wave:.062,cycles:.8,
        name: "紫の星雲から、弧を描く光がランタンに降りた。" },
    shore: {color: "155, 251, 206", start:[.987,.42],c1:[.88,.19],c2:[.69,.09],wave:.097,cycles:1.9,
        name: "遠くの岸辺から、緑の波がうねりながらランタンに届いた。" }
};
let active = null, animation = 0, start = null, finished = false;
const motionMs = 1700;
function point(trail, p) {
    const n = 1-p, [a,b,c,d] = [trail.start, trail.c1, trail.c2, dest];
    const bend = Math.sin(Math.PI*p) * Math.sin((p*trail.cycles+.2)*Math.PI*2) * trail.wave;
    return [
        a[0]*n**3 + 3*b[0]*p*n*n + 3*c[0]*p*p*n + d[0]*p**3,
        a[1]*n**3 + 3*b[1]*p*n*n + 3*c[1]*p*p*n + d[1]*p**3 + bend
    ];
}
function draw(progress, elapsed) {
    if (!ctx || continuation.hidden) return;
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    const dpr = Math.min(devicePixelRatio, 2);
    const pw = Math.round(w*dpr), ph = Math.round(h*dpr);
    if (canvas.width !== pw || canvas.height !== ph) {canvas.width=pw;canvas.height=ph;}
    ctx.setTransform(dpr,0,0,dpr,0,0);
    ctx.clearRect(0,0,w,h);
    if (!active) return;
    const trail = trails[active], fading=1-Math.min(.82,Math.max(0,elapsed-motionMs)/960);
    const count = 100, opacity = reduced.matches ? .84 : fading;
    const stroke = (lo, hi) => {
        ctx.beginPath();
        for(let i=0;i<=count;i++) {
            const p=lo+(hi-lo)*i/count, [x,y]=point(trail,p);
            if(i===0)ctx.moveTo(x*w,y*h);else ctx.lineTo(x*w,y*h);
        }
    };
    ctx.save();
    ctx.lineCap="round";ctx.lineJoin="round";ctx.globalCompositeOperation="screen";
    const tail = Math.max(0,progress-.55);
    for (const [width, brightness, blur] of [[12,.18,21],[4,.48,12],[1.3,.94,4]]) {
        ctx.shadowBlur=blur;ctx.shadowColor="rgb("+trail.color+")";
        ctx.lineWidth=width;ctx.strokeStyle="rgba("+trail.color+", "+brightness*opacity+")";
        stroke(tail,progress);ctx.stroke();
    }
    const [x0,y0]=point(trail,progress),x=x0*w,y=y0*h;
    const arrival = progress>=1;
    const radius = Math.max(14, (arrival?62:29)*Math.min(1.3,w/710));
    ctx.shadowBlur=0;
    const halo=ctx.createRadialGradient(x,y,0,x,y,radius);
    halo.addColorStop(0,"rgba(255, 246, 207, "+(.88*opacity)+")");
    halo.addColorStop(.15,"rgba("+trail.color+", "+(.7*opacity)+")");
    halo.addColorStop(1,"rgba("+trail.color+", 0)");
    ctx.fillStyle=halo;
    ctx.fillRect(x-radius,y-radius,2*radius,2*radius);
    ctx.restore();
}
function tick(ts) {
    if (start === null) start = ts;
    const elapsed = ts-start, p = Math.min(1,elapsed/motionMs);
    draw(p*p*(3-2*p),elapsed);
    if(p>=1&&!finished){finished=true;reading.textContent=trails[active].name;}
    if(elapsed<motionMs+850) animation=requestAnimationFrame(tick);
}
function openScene() {
    film.pause();
    film.hidden=true;continuation.hidden=false;controls.hidden=false;
    begin.setAttribute("aria-expanded","true");
    begin.hidden=true;cue.hidden=true;
    draw(0,0);choices[0].focus({preventScroll:true});
}
begin.addEventListener("click",openScene);
film.addEventListener("ended",() => {
    begin.textContent="続きを体験する";
    cue.textContent="短編の最後の場面から、続きを体験できます。";
});
back.addEventListener("click",() => {
    cancelAnimationFrame(animation);active=null;finished=false;start=null;
    choices.forEach(b=>b.setAttribute("aria-pressed","false"));
    reading.textContent="まだランタンは静かです。";
    continuation.hidden=true;controls.hidden=true;film.hidden=false;
    begin.hidden=false;cue.hidden=false;begin.setAttribute("aria-expanded","false");begin.focus({preventScroll:true});
});
choices.forEach(button=>button.addEventListener("click",()=>{
    cancelAnimationFrame(animation);active=button.dataset.trail;start=null;finished=false;
    choices.forEach(b=>b.setAttribute("aria-pressed",String(b===button)));
    if(reduced.matches){finished=true;draw(1,motionMs);reading.textContent=trails[active].name;return;}
    reading.textContent="光がランタンに近づいてくる。";
    animation=requestAnimationFrame(tick);
}));
new ResizeObserver(()=>draw(active&&finished?1:0,finished?motionMs+850:0)).observe(continuation);
