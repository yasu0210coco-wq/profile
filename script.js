const contactForm = document.getElementById('contact-form');
if (contactForm) {
    const submitBtn = document.getElementById('contact-submit-btn');
    const btnLabel = submitBtn.querySelector('.btn-label');
    const errorBox = document.getElementById('contact-form-error');
    const successBox = document.getElementById('contact-form-success');
    const defaultLabelHTML = btnLabel.innerHTML;

    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        errorBox.hidden = true;
        submitBtn.disabled = true;
        btnLabel.textContent = '送信中...';

        try {
            const response = await fetch(contactForm.action, {
                method: 'POST',
                headers: { 'Accept': 'application/json' },
                body: new FormData(contactForm)
            });

            if (response.ok) {
                contactForm.reset();
                contactForm.hidden = true;
                successBox.hidden = false;
            } else {
                errorBox.textContent = '送信に失敗しました。時間をおいて再度お試しください。';
                errorBox.hidden = false;
            }
        } catch (error) {
            errorBox.textContent = '送信に失敗しました。時間をおいて再度お試しください。';
            errorBox.hidden = false;
        } finally {
            submitBtn.disabled = false;
            btnLabel.innerHTML = defaultLabelHTML;
        }
    });
}

const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const play = document.querySelector('#play');
const film = document.querySelector('#campaign-film');
play.onclick = async () => {
    if (!film.paused) return film.pause();
    if (film.ended) film.currentTime = 0;
    try { await film.play(); } catch { play.textContent = '再生を再試行'; }
};
film.addEventListener('playing', () => { play.textContent = '広告を一時停止'; });
film.addEventListener('pause', () => { play.textContent = '広告を再開'; });
film.addEventListener('ended', () => { play.textContent = 'もう一度再生'; });

document.addEventListener('click', event => {
    const current = event.target.closest('details');
    document.querySelectorAll('details[open]').forEach(panel => {
        if (panel !== current) panel.open = false;
    });
});

const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
        if (entry.isIntersecting) {
            entry.target.classList.add('arrived');
            reveal.unobserve(entry.target);
        }
    }
});
document.querySelectorAll('.work-detail-card, .duo article, section > h2').forEach(el => reveal.observe(el));

const services = {design:'デザイン・Web制作',motion:'広告動画',app:'アプリ開発',
    sns:'SNS運用（監査・投稿制作・運用代行）'};
const requestedService = services[new URLSearchParams(location.search).get('service')];
const serviceSelect = document.querySelector('#service');
if (requestedService) serviceSelect.value = requestedService;
document.querySelectorAll('[data-service]').forEach(link => {
    link.addEventListener('click', () => {
        const selected = services[link.dataset.service];
        if (selected) serviceSelect.value = selected;
    });
});

const rail = document.querySelector('.rail');
const sequence = rail.querySelector('.sequence');
const duplicate = sequence.cloneNode(true);
duplicate.setAttribute('aria-hidden','true');
duplicate.querySelectorAll('a').forEach(link=>link.tabIndex=-1);
rail.querySelector('.track').append(duplicate);
let railPaused = reduced.matches || matchMedia("(max-width: 720px)").matches;
let railVisible = false;
let railTask = 0;
let railTime = 0;
let position = 0;
let hovering = false;
let touching = false;
function labelRail(){
    document.querySelector('#railPause').textContent=railPaused?'一覧を再生':'一覧を停止';
}
function runRail(now){
    if(railTime) position+=Math.min(60,now-railTime)*.035;
    position%=sequence.offsetWidth;
    rail.scrollLeft=position;
    railTime=now;
    railTask=requestAnimationFrame(runRail);
}
function syncRail(){
    cancelAnimationFrame(railTask);
    railTime=0;
    position=rail.scrollLeft;
    if(railVisible && !document.hidden && !railPaused && !hovering && !touching && !rail.contains(document.activeElement)){
        railTask=requestAnimationFrame(runRail);
    }
    labelRail();
}
document.querySelector('#railPause').onclick=()=>{railPaused=!railPaused;syncRail()};
function stepRail(direction){
    const step=sequence.children[1].offsetLeft-sequence.children[0].offsetLeft;
    const width=sequence.offsetWidth;
    rail.scrollLeft=(rail.scrollLeft + direction*step + width)%width;
    syncRail();
}
document.querySelector('#back').onclick=()=>stepRail(-1);
document.querySelector('#forward').onclick=()=>stepRail(1);
rail.addEventListener('pointerenter',e=>{hovering=e.pointerType==='mouse';syncRail()});
rail.addEventListener('pointerleave',()=>{hovering=false;syncRail()});
rail.addEventListener('touchstart',()=>{touching=true;syncRail()},{passive:true});
rail.addEventListener('touchend',()=>{touching=false;syncRail()},{passive:true});
rail.addEventListener('touchcancel',()=>{touching=false;syncRail()});
rail.addEventListener('focusin',syncRail);
rail.addEventListener('focusout',()=>requestAnimationFrame(syncRail));
reduced.addEventListener('change',()=>{railPaused=reduced.matches;syncRail()});
document.addEventListener('visibilitychange',syncRail);
new IntersectionObserver(([e])=>{railVisible=e.isIntersecting;syncRail()}).observe(rail);
labelRail();
