const get = id => document.getElementById(id);
const slides = [
    {heading:'①置く場所の幅と奥行き',body:'棚やシンク下は、内側の寸法を測るのがコツ'},
    {heading:'②出し入れする物の高さ',body:'よく使う物がすっと出せるか確認'},
    {heading:'③通路と扉の開く幅',body:'買ったあとに通せない、を防ぐ'}
];
const presetTopics = {
    kitchen: {
        title:'買う前に測る「3か所」',
        sub:'狭いキッチンの収納で失敗しないために',
        closing:'測ってから買うと、無駄な買い物が減ります。',
        slides:slides.map(slide=>({...slide}))
    },
    tidy: {
        title:'疲れた夜の「5分片づけ」',
        sub:'帰宅後、部屋を全部きれいにしなくていい',
        closing:'5分で終わり。全部片づけるより、明日の自分が困らない場所をひとつ作りましょう。',
        slides:[
            {heading:'① タイマーは5分だけ',body:'終わりを先に決めると、始めるハードルが下がります。'},
            {heading:'② テーブルの一角だけ',body:'よく使う一角から。別の部屋まで片づけに行かなくて大丈夫。'},
            {heading:'③ 迷う物は小さな箱へ',body:'要るか迷う物は、今日は決めない。休日に箱だけ見直します。'}
        ]
    },
    photos: {
        title:'写真を整理する「3つのコツ」',
        sub:'スマホのアルバムで探したい写真が見つからない人へ',
        closing:'消すか迷う写真は残してOK。よく使う写真から見つけやすくしましょう。',
        slides:[
            {heading:'① スクショだけ見直す',body:'役目を終えたスクショは、残している理由があるものと分けます。'},
            {heading:'② 連写は残す1枚を選ぶ',body:'同じ場面の写真を並べ、表情やピントを見比べます。'},
            {heading:'③ よく使う写真を先にまとめる',body:'仕事用、レシピ用など、あとで探しそうなものから分けます。'}
        ]
    }
};
let draftChanged=false;
function markDraftChanged(){draftChanged=true;}
get('load-sample').onclick=()=>{
    if(draftChanged&&!window.confirm('編集した文章とスライドをサンプルで置き換えますか？'))return;
    const select=get('sample-topic'),preset=presetTopics[select.value];
    if(!preset)return;
    for(const key of ['title','sub','closing'])get(key).value=preset[key];
    slides.splice(0,slides.length,...preset.slides.map(slide=>({...slide})));
    buildForm();
    get('strip').scrollLeft=0;
    draftChanged=false;
    get('sample-status').textContent=select.selectedOptions[0].textContent+'を読み込みました。';
};
const palettes = {
    sage:['#f3f3df','#213f32','#b2cd96','#d67148'],
    berry:['#faf0e7','#542b40','#dcb7bd','#ac673b'],
    blue:['#ffffff','#14213d','#e8edff','#244bea']
};
function pages(){
    return [
        {heading:get('title').value,body:get('sub').value,kind:'COVER'},
        ...slides.map(s=>({...s,kind:'POINT'})),
        {heading:'まとめ',body:get('closing').value,kind:'RECAP'}
    ];
}
// Fit line breaks and font size together so the preview and PNG always match.
function paragraph(ctx,text,x,y,width,height,size,bold=false){
    let lines;
    for(;;size-=2){
        ctx.font=(bold?'700 ':'400 ')+size+'px sans-serif';
        lines=[];
        for(const part of text.split('\n')){
            let line='';
            for(const ch of part){
                if(line && ctx.measureText(line+ch).width>width){lines.push(line);line='';}
                line+=ch;
            }
            lines.push(line);
        }
        if(lines.length*size*1.4<=height || size<=16)break;
    }
    lines.forEach((line,i)=>ctx.fillText(line,x,y+i*size*1.4,width));
}
function drawBlue(ctx,page,index,total,scale){
    const [paper,ink,tint,accent]=palettes.blue;
    const cover=index===0, recap=page.kind==='RECAP';
    ctx.fillStyle=paper;ctx.fillRect(0,0,1080,1350);
    ctx.textBaseline='top';
    ctx.fillStyle=accent;ctx.font='700 33px sans-serif';
    ctx.fillText('CAROUSEL NOTES',104,110);
    ctx.textAlign='right';ctx.fillText(String(index+1).padStart(2,'0')+' / '+String(total).padStart(2,'0'),976,110);ctx.textAlign='left';
    ctx.fillRect(104,182,872,4);
    ctx.fillStyle=tint;ctx.beginPath();ctx.arc(879,345,98,0,Math.PI*2);ctx.fill();
    ctx.fillStyle=accent;ctx.font='700 57px sans-serif';ctx.textAlign='center';
    ctx.fillText(cover?'↘':recap?'✓':String(index).padStart(2,'0'),879,315);ctx.textAlign='left';
    ctx.fillStyle=ink;
    const heading=page.heading.replace(/([^\n])「/g,'$1\n「');
    paragraph(ctx,heading,104,cover?448:473,872,365,(cover?125:98)*scale,true);
    paragraph(ctx,page.body,104,871,872,248,48*scale);
    ctx.fillStyle=accent;ctx.fillRect(104,1210,88,10);
    if(recap)paragraph(ctx,'あとで見返せるように保存してね',104,1250,872,62,34,true);
}
function draw(canvas,page,index,total){
    canvas.width=1080; canvas.height=1350;
    const ctx=canvas.getContext('2d');
    const [paper,ink,tint,accent]=palettes[get('theme').value];
    const scale=Number(get('size').value);
    const cover=index===0;
    if(get('theme').value==='blue'){
        drawBlue(ctx,page,index,total,scale);
        return;
    }
    ctx.fillStyle=cover?ink:paper;ctx.fillRect(0,0,1080,1350);
    ctx.fillStyle=cover?paper:ink;ctx.textBaseline='top';
    ctx.font='bold 32px sans-serif';ctx.fillText(page.kind,78,72);ctx.textAlign='right';ctx.fillText((index+1)+'/'+total,1000,72);ctx.textAlign='left';
    ctx.fillRect(78,138,924,3);
    // Overlapping leaves form a consistent print motif across the set.
    ctx.save();ctx.beginPath();ctx.rect(0,163,1080,300);ctx.clip();
    for(let n=0;n<4;n++){
        ctx.fillStyle=[tint,accent,paper,ink][n];ctx.beginPath();
        ctx.ellipse(640+n*125,340-n*12,155,73,-.64,0,Math.PI*2);ctx.fill();
    }
    ctx.restore();ctx.fillStyle=cover?paper:ink;
    const heading=cover ? page.heading.replace(/([^\n])「/g, '$1\n「') : page.heading;
    paragraph(ctx,heading,78,505,924,350,(cover?105:82)*scale,true);
    paragraph(ctx,page.body,78,875,924,290,51*scale);
    if(page.kind==='RECAP'){
        ctx.fillStyle=ink;ctx.fillRect(0,1200,1080,150);ctx.fillStyle=paper;
        paragraph(ctx,'あとで見返せるように保存してね',78,1246,924,80,42*scale,true);
    }else{ctx.fillStyle=accent;ctx.fillRect(78,1240,128,9);}
}
function refresh(){
    const deck=pages(),strip=get('strip');
    while(strip.children.length>deck.length)strip.lastChild.remove();
    deck.forEach((p,i)=>{
        let fig=strip.children[i];
        if(!fig){fig=document.createElement('figure');fig.append(document.createElement('canvas'),document.createElement('figcaption'));strip.append(fig);}
        draw(fig.firstChild,p,i,deck.length);
        fig.lastChild.textContent=(i+1)+' / '+deck.length+'　'+(i===0?'表紙':i===deck.length-1?'まとめ':'本文');
        fig.firstChild.setAttribute('aria-label',[p.heading,p.body].join('。'));
    });
    get('count').textContent='全'+deck.length+'枚';
    get('add').disabled=deck.length>=7;
    get('status').textContent='';
}
function buildForm(){
    get('pages').replaceChildren();
    slides.forEach((slide,i)=>{
        const box=document.createElement('fieldset');
        box.innerHTML='<legend></legend><label>見出し<input maxlength="80"></label><label>本文（改行・箇条書き可）<textarea maxlength="280"></textarea></label><div class="ops"><button>上へ</button><button>下へ</button><button>削除</button></div>';
        box.querySelector('legend').textContent='本文スライド '+(i+2);
        for(const [key,tag] of [['heading','input'],['body','textarea']]){
            const field=box.querySelector(tag);field.value=slide[key];field.oninput=()=>{slide[key]=field.value;};
        }
        const [up,down,remove]=box.querySelectorAll('button');
        function move(offset){markDraftChanged();[slides[i],slides[i+offset]]=[slides[i+offset],slides[i]];buildForm();}
        up.disabled=i===0;down.disabled=i===slides.length-1;remove.disabled=slides.length===1;
        up.onclick=()=>move(-1);down.onclick=()=>move(1);remove.onclick=()=>{markDraftChanged();slides.splice(i,1);buildForm();};
        get('pages').append(box);
    });
    refresh();
}
let pending=0;
get('edit').addEventListener('input',e=>{if(e.target.matches('input, textarea'))markDraftChanged();cancelAnimationFrame(pending);pending=requestAnimationFrame(refresh);});
get('add').onclick=()=>{if(slides.length<5){markDraftChanged();slides.push({heading:'',body:''});buildForm();get('pages').lastChild.querySelector('input').focus();}};
get('save').onclick=async()=>{
    const button=get('save');button.disabled=true;
    try{
        refresh();
        const zip=new JSZip();
        const files=[...get('strip').querySelectorAll('canvas')].map(canvas=>new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(Error()),'image/png')));
        const blobs=await Promise.all(files);
        for(const [i,blob] of blobs.entries())zip.file('slide-'+String(i+1).padStart(2,'0')+'.png',await blob.arrayBuffer());
        const url=URL.createObjectURL(await zip.generateAsync({type:'blob'}));
        const link=document.createElement('a');link.href=url;link.download='carousel-studio.zip';document.body.append(link);link.click();link.remove();
        setTimeout(()=>URL.revokeObjectURL(url),60000);
        get('status').textContent=blobs.length+'枚のPNGをまとめました。';
    }catch{get('status').textContent='保存できませんでした。もう一度お試しください。';}
    finally{button.disabled=false;}
};
buildForm();
