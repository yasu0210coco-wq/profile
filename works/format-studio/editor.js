'use strict';
const get = id => document.getElementById(id);
const photos = [
    ['photos/cafe-1.webp','カフェ / トースト'],['photos/cafe-2.webp','カフェ / ラテ'],
    ['photos/beauty-1.webp','美容室 / ヘア'],['photos/beauty-2.webp','美容室 / 店内'],
    ['photos/recruit-1.webp','建設 / 作業員'],['photos/recruit-2.webp','建設 / チーム']
];
const samplePhotos=new Set(photos.map(p=>p[0]));
const presetTopics={
    cafe:{
        title:'週末、\nひと息つこう。',sub:'甘いものと一杯のコーヒー。カフェの楽しみ方。',
        closing:'お気に入りの一杯を探しに。来店前にメニュー・営業情報をご確認ください。',cta:'次の休日のために保存',
        theme:'sage',layout:'photo',category:'CAFE GUIDE',coverPhoto:photos[0][0],closingPhoto:photos[1][0],
        slides:[
            {heading:'甘い時間を、\nひと皿に。',body:'フレンチトーストとコーヒー。自分のための休憩時間をつくる。',photo:photos[0][0]},
            {heading:'心地よい席で、\n少しゆっくり。',body:'ひとりでも、友人とでも。過ごし方に合わせて席を選んでみて。',photo:''},
            {heading:'出かける前に、\n営業情報を確認。',body:'メニューや営業時間は、お店の最新の案内でチェック。',photo:photos[1][0]}
        ]
    },
    beauty:{
        title:'初めての美容室。\nどう伝えよう？',sub:'なりたい髪を、無理なく相談するための3つの準備。',
        closing:'うまく言葉にできなくても大丈夫。気になることはカウンセリングのときにご相談ください。',cta:'次の美容室選びに保存',
        theme:'berry',layout:'photo',category:'HAIR SALON',coverPhoto:photos[2][0],closingPhoto:photos[3][0],
        slides:[
            {heading:'好きな雰囲気を\n写真で伝える。',body:'気になるスタイルを1〜2枚。色や長さ、どこが好きか伝えると相談しやすくなります。',photo:photos[2][0]},
            {heading:'いつもの髪の悩みを\nひとつだけ。',body:'広がり、朝のセット、まとまりにくさ。普段困っていることから話してみて。',photo:''},
            {heading:'料金や時間も、\n先に聞いておく。',body:'施術内容や料金、所要時間はカウンセリングで確認しましょう。',photo:photos[3][0]}
        ]
    },
    recruit:{
        title:'現場の仕事を、\nもっと知ろう。',sub:'建設の仕事に興味がある人へ。応募前の3つの確認ポイント。',
        closing:'入社前に気になることを確認できると、働く姿を想像しやすくなります。まずは話を聞いてみましょう。',cta:'募集情報・見学について相談',
        theme:'blue',layout:'photo',category:'WORK & TEAM',coverPhoto:photos[4][0],closingPhoto:photos[5][0],
        slides:[
            {heading:'どんな仕事を\nするんだろう？',body:'担当する作業や1日の流れを確認。どの工程に関わるか聞いてみる。',photo:photos[4][0]},
            {heading:'初めての仕事。\n何から覚える？',body:'教育の方法や資格、安全に関する取り組みを具体的に確認しておく。',photo:''},
            {heading:'一緒に働く人を\n知っておこう。',body:'チームの人数や相談先。見学ができる場合は雰囲気にも注目。',photo:photos[5][0]}
        ]
    },
    kitchen:{
        title:'買う前に測る「3か所」',sub:'狭いキッチンの収納で失敗しないために',closing:'測ってから買うと、無駄な買い物が減ります。',cta:'あとで見返せるように保存してね',theme:'blue',layout:'type',category:'CAROUSEL NOTES',
        slides:[{heading:'①置く場所の幅と奥行き',body:'棚やシンク下は、内側の寸法を測るのがコツ'},{heading:'②出し入れする物の高さ',body:'よく使う物がすっと出せるか確認'},{heading:'③通路と扉の開く幅',body:'買ったあとに通せない、を防ぐ'}]
    },
    tidy:{
        title:'疲れた夜の「5分片づけ」',sub:'帰宅後、部屋を全部きれいにしなくていい',closing:'5分で終わり。全部片づけるより、明日の自分が困らない場所をひとつ作りましょう。',cta:'あとで見返せるように保存してね',theme:'sage',layout:'type',category:'CAROUSEL NOTES',
        slides:[{heading:'① タイマーは5分だけ',body:'終わりを先に決めると、始めるハードルが下がります。'},{heading:'② テーブルの一角だけ',body:'よく使う一角から。別の部屋まで片づけに行かなくて大丈夫。'},{heading:'③ 迷う物は小さな箱へ',body:'要るか迷う物は、今日は決めない。休日に箱だけ見直します。'}]
    },
    photos:{
        title:'写真を整理する「3つのコツ」',sub:'スマホのアルバムで探したい写真が見つからない人へ',closing:'消すか迷う写真は残してOK。よく使う写真から見つけやすくしましょう。',cta:'あとで見返せるように保存してね',theme:'berry',layout:'type',category:'CAROUSEL NOTES',
        slides:[{heading:'① スクショだけ見直す',body:'役目を終えたスクショは、残している理由があるものと分けます。'},{heading:'② 連写は残す1枚を選ぶ',body:'同じ場面の写真を並べ、表情やピントを見比べます。'},{heading:'③ よく使う写真を先にまとめる',body:'仕事用、レシピ用など、あとで探しそうなものから分けます。'}]
    }
};
const palettes={
    sage:{paper:'#f5f0e3',ink:'#244635',tint:'#dce5d5',accent:'#a95437'},
    berry:{paper:'#f7ede7',ink:'#563747',tint:'#e7c7c3',accent:'#a24957'},
    blue:{paper:'#f3f6f9',ink:'#18334d',tint:'#d6e3ed',accent:'#205f92'}
};
const slides=[];
let cover={photo:''},closing={photo:''},category='CAROUSEL NOTES',activePreset='',draftChanged=false;
let pending=0;
const images=new Map();
function imageEntry(src){
    if(!src)return null;
    if(images.has(src))return images.get(src);
    const entry={img:new Image(),state:'loading',promise:null};
    images.set(src,entry);
    entry.promise=new Promise(resolve=>{
        const complete=state=>{entry.state=state;resolve(state);queueRefresh();};
        entry.img.onload=()=>complete('ready');
        entry.img.onerror=()=>complete('failed');
        entry.img.src=src;
    });
    return entry;
}
function queueRefresh(){cancelAnimationFrame(pending);pending=requestAnimationFrame(refresh);}
function markDraftChanged(){draftChanged=true;}
function pages(){
    return [{heading:get('title').value,body:get('sub').value,kind:'COVER',photo:cover.photo},...slides.map(s=>({...s,kind:'POINT'})),{heading:'まとめ',body:get('closing').value,cta:get('cta').value,kind:'RECAP',photo:closing.photo}];
}
function fitText(ctx,text,width,height,size,bold=false,min=22){
    let lines=[],lineHeight;
    for(size=Math.floor(size);size>=min;size-=2){
        ctx.font=(bold?'700 ':'400 ')+size+'px "Hiragino Sans","Yu Gothic","Noto Sans CJK JP",sans-serif';
        lines=[];
        for(const part of String(text??'').split('\n')){
            let line='';
            for(const ch of part){
                if(line&&ctx.measureText(line+ch).width>width){lines.push(line);line='';}
                line+=ch;
            }
            lines.push(line);
        }
        lineHeight=size*1.28;
        if(lines.length*lineHeight<=height || size-2<min)break;
    }
    return {lines,size,lineHeight,bold};
}
function paragraph(ctx,text,x,y,width,height,size,bold=false,min=22){
    const font=fitText(ctx,text,width,height,size,bold,min);
    ctx.font=(bold?'700 ':'400 ')+font.size+'px "Hiragino Sans","Yu Gothic","Noto Sans CJK JP",sans-serif';
    const maxLines=Math.max(1,Math.floor(height/font.lineHeight));
    font.lines.slice(0,maxLines).forEach((line,i)=>{
        if(i===maxLines-1&&font.lines.length>maxLines){
            while(line&&ctx.measureText(line+'…').width>width)line=line.slice(0,-1);
            line+='…';
        }
        ctx.fillText(line,x,y+i*font.lineHeight,width);
    });
}
function pill(ctx,x,y,width,height,fill){
    ctx.fillStyle=fill;ctx.beginPath();ctx.roundRect(x,y,width,height,height/2);ctx.fill();
}
function meta(ctx,idx,total,ink,cat=category){
    ctx.fillStyle=ink;ctx.font='700 27px system-ui,sans-serif';ctx.textAlign='left';ctx.fillText(cat,64,61);ctx.textAlign='right';ctx.fillText(String(idx+1).padStart(2,'0')+' / '+String(total).padStart(2,'0'),1016,61);ctx.textAlign='left';
}
function photoRect(ctx,page,x,y,w,h,pal){
    const entry=imageEntry(page.photo);
    if(!entry||entry.state!=='ready'){
        ctx.fillStyle=pal.tint;ctx.fillRect(x,y,w,h);
        if(page.photo){ctx.fillStyle=pal.ink;ctx.font='400 32px sans-serif';ctx.textAlign='center';ctx.fillText(entry?.state==='failed'?'画像を読み込めませんでした':'画像を読み込み中',x+w/2,y+h/2);ctx.textAlign='left';}
        return false;
    }
    const im=entry.img,scale=Math.max(w/im.naturalWidth,h/im.naturalHeight),sw=w/scale,sh=h/scale;
    // Preserve helmet and faces in the sample recruiting photographs when cropped horizontally.
    const focusY=page.photo.startsWith('photos/recruit-')?.08:.5;
    ctx.drawImage(im,(im.naturalWidth-sw)/2,(im.naturalHeight-sh)*focusY,sw,sh,x,y,w,h);
    return true;
}
function foot(ctx,page,index,total,pal,y=1285,ink=pal.ink){
    const disclosure=samplePhotos.has(page.photo)&&get('layout').value!=='type'?'自主制作サンプル / AI生成写真':'CAROUSEL STUDIO';
    ctx.fillStyle=ink;ctx.font='700 22px sans-serif';ctx.fillText(disclosure,64,y);
    ctx.textAlign='right';ctx.fillText(index===total-1?'END':'SWIPE →',1016,y);ctx.textAlign='left';
}
function drawType(ctx,page,index,total,scale,pal){
    const cover=index===0,recap=page.kind==='RECAP';
    ctx.fillStyle=cover?pal.ink:pal.paper;ctx.fillRect(0,0,1080,1350);
    const ink=cover?pal.paper:pal.ink;
    meta(ctx,index,total,ink);
    ctx.fillStyle=ink;ctx.fillRect(64,117,952,2);
    ctx.fillStyle=cover?pal.tint:pal.accent;
    ctx.beginPath();ctx.arc(865,335,112,0,Math.PI*2);ctx.fill();
    ctx.fillStyle=cover?pal.ink:pal.paper;ctx.font='700 60px sans-serif';ctx.textAlign='center';
    ctx.fillText(cover?'↘':recap?'✓':String(index).padStart(2,'0'),865,300);ctx.textAlign='left';
    ctx.fillStyle=ink;
    paragraph(ctx,page.heading.replace(/([^\n])「/g,'$1\n「'),64,474,952,360,(cover?114:98)*scale,true);
    paragraph(ctx,page.body,64,855,952,recap?250:320,48*scale);
    if(recap){ctx.fillStyle=pal.ink;ctx.fillRect(64,1130,952,104);ctx.fillStyle=pal.paper;paragraph(ctx,page.cta,97,1160,885,60,38*scale,true);}
    else {ctx.fillStyle=cover?pal.tint:pal.accent;ctx.fillRect(64,1220,132,10);}
    foot(ctx,page,index,total,pal,1285,ink);
}
function drawPhoto(ctx,page,index,total,scale,pal){
    if(!page.photo){drawType(ctx,page,index,total,scale,pal);return;}
    const cover=index===0,recap=page.kind==='RECAP';
    ctx.fillStyle=pal.paper;ctx.fillRect(0,0,1080,1350);
    meta(ctx,index,total,pal.ink);
    ctx.fillStyle=pal.ink;ctx.fillRect(64,118,952,2);
    // Full-width photograph clipped to a compact editorial rectangle.
    const imgTop=158,imgH=cover?579:recap?415:505;
    ctx.save();ctx.beginPath();ctx.roundRect(64,imgTop,952,imgH,24);ctx.clip();photoRect(ctx,page,64,imgTop,952,imgH,pal);ctx.restore();
    const tag=cover?'GUIDE':recap?'CHECKLIST':'POINT '+String(index).padStart(2,'0');
    const y=imgTop+imgH+38;
    ctx.fillStyle=pal.accent;ctx.font='700 26px system-ui,sans-serif';ctx.fillText(tag,64,y);
    const hY=y+48;
    ctx.fillStyle=pal.ink;
    paragraph(ctx,page.heading,64,hY,952,cover?245:recap?145:236,(cover?104:recap?76:92)*scale,true,30);
    const bodyY=hY+(cover?251:recap?152:245);
    paragraph(ctx,page.body,64,bodyY,952,recap?213:122,(recap?48:43)*scale,false,22);
    if(recap){
        ctx.fillStyle=pal.ink;ctx.beginPath();ctx.roundRect(64,1134,952,100,13);ctx.fill();ctx.fillStyle=pal.paper;
        paragraph(ctx,page.cta,95,1162,890,60,36*scale,true);
    }
    foot(ctx,page,index,total,pal);
}
function drawFull(ctx,page,index,total,scale,pal){
    if(!page.photo){drawType(ctx,page,index,total,scale,pal);return;}
    ctx.fillStyle=pal.ink;ctx.fillRect(0,0,1080,1350);
    photoRect(ctx,page,0,0,1080,1350,pal);
    const gradient=ctx.createLinearGradient(0,0,0,1350);
    gradient.addColorStop(0,'rgba(8,20,25,.58)');gradient.addColorStop(.28,'rgba(8,20,25,.06)');gradient.addColorStop(.48,'rgba(8,20,25,.60)');gradient.addColorStop(1,'rgba(8,20,25,.93)');
    ctx.fillStyle=gradient;ctx.fillRect(0,0,1080,1350);
    meta(ctx,index,total,'#fff');
    const cover=index===0,recap=page.kind==='RECAP';
    ctx.fillStyle=pal.paper;ctx.font='700 26px sans-serif';ctx.fillText(cover?'GUIDE':recap?'CHECKLIST':'POINT '+String(index).padStart(2,'0'),64,620);
    paragraph(ctx,page.heading,64,670,952,recap?160:280,(cover?108:recap?86:94)*scale,true);
    paragraph(ctx,page.body,64,recap?846:958,952,recap?240:260,45*scale);
    if(recap){pill(ctx,64,1138,952,94,pal.paper);ctx.fillStyle=pal.ink;paragraph(ctx,page.cta,98,1163,880,58,35*scale,true);}
    foot(ctx,page,index,total,pal,1285,'#fff');
}
function draw(canvas,page,index,total){
    canvas.width=1080;canvas.height=1350;const ctx=canvas.getContext('2d');
    ctx.textBaseline='top';ctx.textAlign='left';
    const pal=palettes[get('theme').value]||palettes.sage,scale=Number(get('size').value)||1;
    switch(get('layout').value){case 'photo':drawPhoto(ctx,page,index,total,scale,pal);break;case 'full':drawFull(ctx,page,index,total,scale,pal);break;default:drawType(ctx,page,index,total,scale,pal);}
}
function refresh(){
    const deck=pages(),strip=get('strip');
    while(strip.children.length>deck.length)strip.lastChild.remove();
    deck.forEach((p,i)=>{
        let fig=strip.children[i];
        if(!fig){fig=document.createElement('figure');fig.append(document.createElement('canvas'),document.createElement('figcaption'));strip.append(fig);}
        draw(fig.firstChild,p,i,deck.length);
        fig.lastChild.textContent=(i+1)+' / '+deck.length+'　'+(i===0?'表紙':i===deck.length-1?'まとめ':'本文');
        fig.firstChild.setAttribute('role','img');fig.firstChild.setAttribute('aria-label',[p.heading,p.body,p.cta||''].filter(Boolean).join('。'));
    });
    get('count').textContent='全'+deck.length+'枚';get('add').disabled=deck.length>=7;
    const pal=palettes[get('theme').value]||palettes.sage;
    [...document.querySelectorAll('.swatches i')].forEach((el,i)=>el.style.background=Object.values(pal)[i]);
}
function photoControl(container,page){
    const wrap=document.createElement('div');wrap.className='photo-control';
    const label=document.createElement('label');label.textContent='写真を選ぶ';
    const select=document.createElement('select');select.append(new Option('写真なし（文字中心）',''));
    photos.forEach(([src,name])=>select.append(new Option(name+'（AI生成）',src)));
    function sync(){
        const custom=[...select.options].find(o=>o.value==='custom');
        if(custom)custom.remove();
        if(page.photo&&!samplePhotos.has(page.photo))select.append(new Option('自分の写真（端末内）','custom'));
        select.value=page.photo?(samplePhotos.has(page.photo)?page.photo:'custom'):'';
    }
    label.append(select);wrap.append(label);
    const uploadLabel=document.createElement('label');uploadLabel.textContent='自分の写真を追加';
    const file=document.createElement('input');file.type='file';file.accept='image/png,image/jpeg,image/webp';uploadLabel.append(file);wrap.append(uploadLabel);
    const status=document.createElement('p');status.className='photo-status';status.setAttribute('role','status');status.textContent='JPEG / PNG / WebP、12MB以内（端末内のみ）';wrap.append(status);
    sync();
    let uploadVersion=0;
    select.onchange=()=>{uploadVersion++;if(select.value!=='custom'){page.photo=select.value;file.value='';status.textContent='JPEG / PNG / WebP、12MB以内（端末内のみ）';sync();markDraftChanged();queueRefresh();}};
    file.onchange=async()=>{
        const chosen=file.files[0],version=++uploadVersion;
        if(!chosen)return;
        if(!['image/jpeg','image/png','image/webp'].includes(chosen.type)||chosen.size>12*1024*1024){status.textContent='JPEG / PNG / WebP、12MB以内の画像を選んでください。';file.value='';return;}
        try{
            const data=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(chosen);});
            const entry=imageEntry(data);
            if(await entry.promise!=='ready')throw Error('decode');
            if(version!==uploadVersion||!wrap.isConnected)return;
            // Resize very large photos in-browser for a responsive editor; no external upload.
            if(Math.max(entry.img.naturalWidth,entry.img.naturalHeight)>2200){
                const cv=document.createElement('canvas'),ratio=2200/Math.max(entry.img.naturalWidth,entry.img.naturalHeight);
                cv.width=Math.round(entry.img.naturalWidth*ratio);cv.height=Math.round(entry.img.naturalHeight*ratio);cv.getContext('2d').drawImage(entry.img,0,0,cv.width,cv.height);
                page.photo=cv.toDataURL('image/jpeg',.92);images.delete(data);imageEntry(page.photo);
            }else page.photo=data;
            status.textContent='写真を追加しました（端末内のみ）。';markDraftChanged();sync();queueRefresh();
        }catch{if(version===uploadVersion)status.textContent='画像を読み込めませんでした。別の画像をお選びください。';}
        finally{if(version===uploadVersion)file.value='';}
    };
    container.replaceChildren(wrap);
}
function buildForm(){
    get('pages').replaceChildren();
    slides.forEach((slide,i)=>{
        const box=document.createElement('fieldset');
        box.innerHTML='<legend></legend><label>見出し<textarea rows="2" maxlength="80"></textarea></label><label>本文（改行・箇条書き可）<textarea maxlength="280"></textarea></label><div class="photo-mount"></div><div class="ops"><button type="button">上へ</button><button type="button">下へ</button><button type="button">削除</button></div>';
        box.querySelector('legend').textContent=String(i+2).padStart(2,'0')+' / 本文スライド';
        const [head,body]=box.querySelectorAll('textarea');
        head.value=slide.heading;body.value=slide.body;
        head.oninput=()=>{slide.heading=head.value;};body.oninput=()=>{slide.body=body.value;};
        const [up,down,remove]=box.querySelectorAll('button');
        function move(offset){markDraftChanged();[slides[i],slides[i+offset]]=[slides[i+offset],slides[i]];buildForm();}
        up.disabled=i===0;down.disabled=i===slides.length-1;remove.disabled=slides.length===1;
        up.onclick=()=>move(-1);down.onclick=()=>move(1);remove.onclick=()=>{markDraftChanged();slides.splice(i,1);buildForm();};
        get('pages').append(box);photoControl(box.querySelector('.photo-mount'),slide);
    });refresh();
}
function setPreset(key,initial=false){
    const preset=presetTopics[key];if(!preset)return false;
    if(!initial&&draftChanged&&!window.confirm('編集した文章・写真・スライドをサンプルで置き換えますか？'))return false;
    for(const id of ['title','sub','closing','cta','theme','layout'])get(id).value=preset[id];
    category=preset.category;cover={photo:preset.coverPhoto||''};closing={photo:preset.closingPhoto||''};
    slides.splice(0,slides.length,...preset.slides.map(s=>({...s,photo:s.photo||''})));
    get('sample-topic').value=key;activePreset=key;
    document.querySelectorAll('[data-sample]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.sample===key)));
    photoControl(get('cover-photo'),cover);photoControl(get('closing-photo'),closing);
    buildForm();get('strip').scrollLeft=0;draftChanged=false;
    get('sample-status').textContent=get('sample-topic').selectedOptions[0].textContent+'を読み込みました。';
    get('status').textContent='';
    return true;
}
get('load-sample').onclick=()=>{if(!setPreset(get('sample-topic').value))get('sample-topic').value=activePreset;};
document.querySelectorAll('[data-sample]').forEach(button=>button.onclick=()=>{setPreset(button.dataset.sample);});
get('edit').addEventListener('input',e=>{if(!e.target.matches('input[type=file]')){markDraftChanged();queueRefresh();get('status').textContent='';}});
get('edit').addEventListener('change',e=>{if(e.target.matches('select')){markDraftChanged();queueRefresh();get('status').textContent='';}});
get('add').onclick=()=>{if(slides.length<5){markDraftChanged();slides.push({heading:'',body:'',photo:''});buildForm();get('pages').lastChild.querySelector('textarea').focus();}};
get('save').onclick=async()=>{
    const button=get('save');button.disabled=true;get('status').textContent='画像を準備しています…';
    try{
        if(get('layout').value!=='type'){
            const results=await Promise.all(pages().filter(p=>p.photo).map(p=>imageEntry(p.photo).promise));
            if(results.includes('failed'))throw Error('photo');
        }
        refresh();const zip=new JSZip();
        const files=[...get('strip').querySelectorAll('canvas')].map(canvas=>new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(Error('png')),'image/png')));
        const blobs=await Promise.all(files);
        for(const [i,blob] of blobs.entries())zip.file('slide-'+String(i+1).padStart(2,'0')+'.png',await blob.arrayBuffer());
        const url=URL.createObjectURL(await zip.generateAsync({type:'blob'}));const link=document.createElement('a');link.href=url;link.download='carousel-studio.zip';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
        get('status').textContent=blobs.length+'枚のPNGをまとめました。';
    }catch(error){get('status').textContent=error?.message==='photo'?'読み込めない写真があります。別の写真または写真なしを選んでください。':'保存できませんでした。もう一度お試しください。';}
    finally{button.disabled=false;}
};
const query=new URLSearchParams(location.search).get('sample');
setPreset(Object.hasOwn(presetTopics,query)?query:'cafe',true);
