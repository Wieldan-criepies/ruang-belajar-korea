const $=s=>document.querySelector(s), esc=escapeText;
const paths={
 awal:'M3 10 12 3l9 7v11h-6v-7H9v7H3Z',
 belajar:'M12 6Q8 3 2 5v15q6-2 10 1 4-3 10-1V5q-6-2-10 1v15',
 bandingkan:'M3 7h17l-4-4M21 17H4l4 4',
 latihan:'M6 4H3v17h18V4h-3M8 2h8v5H8zM8 14l3 3 5-6',
 progres:'M4 20v-6m7 6V9m7 11V4',
 moon:'M20 15A9 9 0 0 1 9 3a9.5 9.5 0 1 0 11 12Z',
 sun:'M7 12a5 5 0 1 0 10 0 5 5 0 1 0-10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1 1m14 14 1 1M4 20l1-1M19 5l1-1',
 clock:'M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0M12 7v5l3 2',
 target:'M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0M8 12a4 4 0 1 0 8 0 4 4 0 1 0-8 0',
 arrow:'M4 12h16m-6-6 6 6-6 6'
};
const icon=k=>`<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]}"/></svg>`;
$('nav').innerHTML=['Beranda','Materi','Bandingkan','Latihan','Progres'].map((name,i)=>{
 const id=Object.keys(paths)[i];return `<a href="#${id}">${icon(id)}${name}</a>`
}).join('');
function theme(dark){
 document.body.classList.toggle('dark',dark);
 $('#theme').innerHTML=icon(dark?'sun':'moon');
 $('#theme').setAttribute('aria-pressed',dark);
}
theme(localStorage.getItem('mode')==='dark');
$('#theme').onclick=()=>{let dark=!document.body.classList.contains('dark');theme(dark);localStorage.setItem('mode',dark?'dark':'light')};

const ids=Object.keys(grammarRules);
const entry=k=>patternBreakdowns[k]||extraBreakdowns[+k.slice(1)];
const title=k=>k.startsWith('x')?entry(k).form:chapters[parseInt(k)-1].grammar[k.endsWith('b')?1:0].form;
const linked='36b 36b 47b 39b 54b x1 55a 55a 60a 47a 49b x2 25b x0 31a 31b 32b 33a 33b 50b 37a 38a food 40a 11b x4'.split(' ');
const pattern=k=>k.startsWith("c")?groups["Sebab dan akibat"].split(" ")[+k.slice(1)]:k.startsWith('q')?linked[+k.slice(1)]:k.startsWith('t')?k.slice(1)+'a':k;
const nameOf=k=>pattern(k)==='food'?'Kosakata kantin':title(pattern(k));
const cats=['Jenis kata','Subjek','Waktu klausa','Konjugasi','Konteks','Pola serupa'];
const types=['15b 27a 31b 33a 35b 36a 59b','8a 11b 16a 20b 25a 36b 38a 46b 49b x4','5b 17a 22b 27b 39b 47b 49a 51a 52a 53a 56b','1b 2a 2b 3a 4a 4b 6a 7a 12a 14a 14b 21b 22a 23a 26b 34b 35a 42b 50b 58a','1a 3b 5a 6b 9a 9b 10a 10b 11a 13b 18b 20a 24b 26a 29b 30a 32a 33b 34a 43b 44a 45a 54a 58b'];
function category(k){
 if(k.startsWith('t'))return 4;
 if(k.startsWith('c'))return [5,4,2,1,3,5,0,4][+k.slice(1)];
 if(k==='49b')return 2;
 if(k.startsWith('q'))return [1,1,2,2,5,5,5,2,3,1,1,3,3,5,4,0,4,5,4,5,5,1,4,5,4,1][+k.slice(1)];
 const n=types.findIndex(t=>t.split(' ').includes(k));return n<0?5:n;
}
const historyData=JSON.parse(localStorage.getItem('study-log-v1')||'[]');
const day=()=>new Date().toLocaleDateString('sv-SE');
function record(k,right,picked){
 historyData.push({k,right,picked,date:day(),category:category(k)});
 localStorage.setItem('study-log-v1',JSON.stringify(historyData));
}
function stats(){
 const level={},last={},errors={},count={};
 for(const item of historyData){
  const {k,right,date}=item;
  if(!right){errors[k]=item;count[pattern(k)]=(count[pattern(k)]||0)+1}
  if(ids.includes(k))level[k]=right?Math.min(2,(level[k]||0)+(last[k]?.date===date&&last[k].right?0:1)):0;
  last[k]=item;
 }
 const due=Object.keys(last).filter(k=>!last[k].right||ids.includes(k)&&level[k]<2&&last[k].date!==day());
 const mastered=ids.filter(k=>level[k]===2);
 const ranking=Object.keys(count).sort((a,b)=>count[b]-count[a]);
 const accuracy=historyData.length?Math.round(100*historyData.filter(e=>e.right).length/historyData.length)+'%':'—';
 return {last,level,due,errors,count,ranking,mastered,accuracy}
}
const groups={
 'Sebab dan akibat':'12b 22a 25b 49b 60a x3 x2 48b',
 'Waktu dan urutan':'39b 22b 28a 50a 51a 55a 56b 47a 38a',
 'Tujuan dan niat':'24a 25a 54b x1 17b 45a 47b 11b 36b',
 'Dugaan dan kesan':'30a 31a 40b 43a 43b 59b 57a',
 'Izin dan kewajiban':'26a 29b 11a 21b 24b 44a',
 'Kutipan':'34b 37b 39a 42b 50b'
};
const focus=['Penyebab langsung','Alasan untuk saran atau instruksi','Penjelasan sebab secara eksplisit','Sibuk melakukan A sehingga B terhambat','Kejadian tak terduga','Gangguan dari suasana sekitar','Sebab yang disalahkan','Berkat sesuatu yang membantu'];
let selectedGroup=Object.keys(groups)[0],pair=['12b','22a'];
const groupKeys=()=>groups[selectedGroup].split(' ');
function makeQuiz(k){
 if(k.startsWith("c"))return causeQuiz(k);
 if(k.startsWith('q'))return practiceQuestions[+k.slice(1)];
 if(k.startsWith('t')){
  let n=+k.slice(1),g=chapters[n-1].grammar[0];
  const options=[g,chapters[n%60].grammar[0],chapters[(n+10)%60].grammar[0]].map(v=>({label:v.translation,reason:v.korean})).sort(()=>Math.random()-.5);
  return {key:k,prompt:'Apa arti kalimat ini? '+g.korean,group:'Bab '+n,model:g.korean,rule:g.meaning,options,correct:options.findIndex(o=>o.label===g.translation)}
 }
 const e=entry(k),options=[e.answer,e.distractor].sort(()=>Math.random()-.5);
 return {key:k,prompt:e.prompt,group:'Pilih bentuk yang paling sesuai',model:e.prompt.replace('___',e.answer),rule:e.reason,correct:options.indexOf(e.answer),options:options.map(label=>({label,reason:label===e.answer?'Sesuai konteks soal.':'Perhatikan perbedaannya. '+e.contrast}))}
}
function launch(keys){
 if(!keys.length)return;
 practiceSet=keys.map(makeQuiz);practiceIndex=0;practiceScore=0;missedQuestions=[];renderPractice();go('latihan')
}
function compare(){
 const keys=groupKeys();
 $('#bandingkan').innerHTML=`<span class="badge">Tata bahasa</span><h1>Bandingkan pola</h1>
 <div class="actions">${Object.keys(groups).map(g=>`<button data-group="${g}" class="${selectedGroup===g?'active':''}">${g}</button>`).join('')}</div>
 <div class="card"><div class="heading"><h2>${selectedGroup}</h2><button class="primary" data-start="group">Latihan · ${keys.length} soal ${icon('arrow')}</button></div>
 ${keys.map((k,i)=>`<a class="line" href="#pola-${k}"><b lang="ko">${esc(title(k))}</b><span>${keys[0]==='12b'?focus[i]:esc(grammarRules[k].functions.join(' · '))}</span>↗</a>`).join('')}</div>
 <h2>Pilih dua dari 126 pola</h2><div class="grid">${pair.map((k,i)=>`<div class="card"><select aria-label="Pola ${i+1}" data-pair="${i}">${ids.map(id=>`<option value="${id}" ${id===k?'selected':''}>${id} · ${esc(title(id))}</option>`).join('')}</select>
 <p lang="ko">${esc(grammarExamples[k].korean)}</p><p>${esc(grammarExamples[k].translation)}</p><b>Cara memilih</b><p>${esc(entry(k).contrast)}</p>
 <p>${esc(grammarRules[k].note)}</p><a href="#pola-${k}">Bedah lengkap ↗</a></div>`).join('')}</div><button class="primary" data-start="pair">Latih kedua pola</button>`;
}

const metrics=s=>`<div class="metrics">${[
 ['belajar','Bab selesai',state.done.length,'60','belajar'],
 ['target','Pola dikuasai',s.mastered.length,'126','progres'],
 ['progres','Akurasi',s.accuracy,'','progres'],
 ['clock','Ulang hari ini',s.due.length,'','progres']
].map(([symbol,label,value,max,link])=>`<a href="#${link}"><i>${icon(symbol)}</i><div><small>${label}</small><strong>${value} ${max?`<small>/ ${max}</small>`:''}</strong></div></a>`).join('')}</div>`;
function dashboard(){
 const s=stats(),c=chapters[state.chapter-1];
 const started=localStorage.getItem('lastChapter')||state.done.length;
 $('#dashboard').innerHTML=`<div class="hero"><div><span class="badge">EPS-TOPIK &nbsp; · &nbsp; EDISI 2024</span>
 <h1>안녕하세요!</h1><p>${started?'Terakhir dipelajari':'Mulai dari'} · Bab ${String(c.number).padStart(2,'0')} &nbsp; ${esc(c.title)}</p>
 <a class="primary" href="#bab-${c.number}">${started?'Lanjut belajar':'Mulai belajar'} ${icon('arrow')}</a></div></div>
 ${metrics(s)}
 <div class="grid"><div class="card"><div class="heading"><h2>Belajar hari ini</h2>${icon('belajar')}</div>
 <a class="line" href="#bab-${c.number}"><i>01</i><span><b>${esc(c.title)}</b><small>${c.grammar.map(g=>esc(g.form)).join(' &nbsp; · &nbsp; ')}</small></span>→</a>
 <a class="line" href="#bandingkan"><i>02</i><span><b>Bedakan sebab dan akibat</b><small>8 pola yang mudah tertukar</small></span>→</a>
 <a class="line" href="#latihan"><i>03</i><span><b>Latihan analisis soal</b><small>26 soal dengan pembahasan</small></span>→</a></div>
 <div class="card"><div class="heading"><h2>Perlu diulang</h2>${icon('clock')}</div>
 ${s.due.length?`<p>${s.due.length} soal menunggu. ${s.due.slice(0,3).map(nameOf).map(esc).join(' · ')}</p><button class="primary" data-start="due">Ulang sekarang →</button>`:'<p>Belum ada soal yang jatuh tempo. Jawaban yang keliru akan muncul di sini.</p>'}
 ${s.ranking.length?`<h4>Paling sering keliru</h4>${s.ranking.slice(0,3).map(k=>`<div>${esc(k==='food'?'Kosakata kantin':title(k))} · ${s.count[k]} kali</div>`).join('')}`:'<blockquote lang="ko">오늘의 작은 연습이 내일의 실력으로.<small lang="id">Latihan kecil hari ini membangun kemampuan esok hari.</small></blockquote>'}
 <a href="#progres">Buku kesalahan ↗</a></div></div>`;
}
let filterError='all';
function progress(){
 const s=stats(),miss=historyData.filter(x=>!x.right), filtered=miss.filter(x=>filterError==='all'||x.category===+filterError);
 $('#progres').innerHTML=`<h1>Progres belajar</h1>${metrics(s)}
 <div class="card"><div class="heading"><h2>Penguasaan pola</h2><button data-start="due" ${s.due.length?'':'disabled'}>Ulang hari ini · ${s.due.length}</button></div>
 <p>Jawab kuis pola dengan benar pada dua hari berbeda untuk menguasainya. Setelah satu jawaban benar, ulangi besok. Jawaban salah pada kuis pola mengulang hitungan. Akurasi menghitung semua jawaban, termasuk percobaan ulang.</p>
 <p>○ Belum dikuasai &nbsp; ◐ Sekali benar &nbsp; ✓ Dikuasai</p>
 <details><summary>Lihat 120 pola inti dan 6 tambahan</summary><div class="master">${ids.map(k=>`<a href="#pola-${k}">${['○','◐','✓'][s.level[k]||0]} ${k} · ${esc(title(k))}</a>`).join('')}</div></details></div>
 <div class="card"><h2>Buku kesalahan</h2><p>${miss.length} jawaban salah dari ${historyData.length} percobaan. Kelompok mengikuti aspek yang diuji. Progres disimpan di browser ini.</p>
 <div class="actions">${['Semua',...cats].map((label,i)=>{const value=i?String(i-1):'all';return `<button class="${value===filterError?'active':''}" data-category="${value}">${label} · ${i?miss.filter(e=>e.category===i-1).length:miss.length}</button>`}).join('')}</div>
 ${filtered.length?`<button class="primary" data-start="errors">Ulang soal dalam kelompok ini</button>`:'<p>Belum ada kesalahan di kelompok ini.</p>'}
 ${filtered.reverse().map(e=>{const q=makeQuiz(e.k);return `<details class="mistake"><summary>${esc(nameOf(e.k))} · ${cats[e.category]} · ${e.date} ${s.last[e.k].right?'✓ Sudah diperbaiki':''}</summary>
 <p>${esc(q.prompt)}</p><p class="bad">Pilihanmu · ${esc(e.picked)}</p><p class="good">Jawaban · ${esc(q.options[q.correct].label)}</p><p>${esc(q.rule)}</p><button data-replay="${e.k}">Ulangi soal</button> ${pattern(e.k)==='food'?'':`<a href="#pola-${pattern(e.k)}">Baca pola</a>`}</details>`}).join('')}</div>`
}
const summaryTimes={bare:'Dasar tanpa -았/었- atau -겠-',single:'Satu predikat',none:'Tanpa klausa terpisah',past:'Lampau',future:'Rencana atau dugaan',free:'Sesuai konteks',complete:'Sudah selesai',realized:'Hasil nyata',reported:'Dampak atau usaha',request:'Sekarang atau nanti'};
function ruleRows(rows,r,id,e){
 const labels=[r.attachment,r.subject==='same'?'Pelaku sama':r.subject==='either'?'Bisa berbeda':'Cek pelaku',summaryTimes[r.first]||'Cek bentuk',summaryTimes[r.second]||'Cek waktu',{B:'Bisa',X:'Hindari',reasonEPS:'Hindari',C:'Cek fungsi',Q:'Berita atau tanya'}[r.ending]||'Cek konteks'];
 if(id==='49b'){
  labels[0]='V saja · bukan A atau N';
  labels[2]='Tanpa -았/었- dan -겠-';
  labels[3]='Lampau bisa';
  labels[4]='Tidak untuk instruksi';
 }
 const samples=[
 ['서류를 정리하느라고 늦었어요.','서류가 많느라고 늦었어요.','정리하다 adalah kegiatan. 많다 menyatakan sifat. Untuk menyatakan dokumen banyak, gunakan 서류가 많아서 늦었어요.'],
 ['제가 일하느라고 전화를 못 받았어요.','제가 일하느라고 동생이 전화를 못 받았어요.','Dalam pola dasar ini, orang yang sibuk juga yang gagal menjawab telepon.'],
 ['어제 일하느라고 못 갔어요.','어제 일했느라고 못 갔어요.','Penanda lampau cukup pada 못 갔어요.'],
 ['어제 일하느라고 못 갔어요.','어제 일하느라고 내일 못 갔어요.','내일 bertentangan dengan laporan lampau 못 갔어요 dalam konteks ini.'],
 ['일하느라고 못 갔어요.','일하느라고 가지 마세요.','B menyatakan dampak kegiatan, bukan larangan atau ajakan.']
 ];
 const filled=x=>e.prompt.replace('___',x);
 return '<div class="rules">'+rows.map(([label,rule,example],i)=>{
 const [yes,no,why]=id==='49b'?samples[i]:[filled(e.answer),filled(e.distractor),e.reason];
 const flag=i===4&&['X','reasonEPS'].includes(r.ending)?'bad':i===0||i===4&&r.ending==='B'?'good':'check';
 return `<details><summary>${label}<span class="${flag}">${flag==='bad'?'×':flag==='good'?'✓':'◆'} ${labels[i]}</span></summary><p>${rule}</p><p class="rule-evidence"><b>Pada contoh</b> · ${esc(example)}</p>
 <details class="pair"><summary>Bandingkan jawaban untuk pola ini</summary><p class="good">✓ ${esc(yes)}</p><p class="bad">× Kurang tepat untuk soal ini · ${esc(no)}</p><p>${esc(why)}</p></details></details>`
 }).join('')+'</div>';
}

function go(hash){
 if(location.hash==='#'+hash)route();else location.hash=hash;
}
function route(){
 const hash=location.hash.slice(1),id=hash.startsWith('pola-')&&ids.includes(hash.slice(5))?hash.slice(5):null;
 const chapter=id&&!id.startsWith('x')?parseInt(id):/^bab-\d+$/.test(hash)?Number(hash.slice(4)):0;
 const tab=id?.startsWith('x')?'pola-tambahan':chapter?'belajar':['belajar','bandingkan','latihan','progres','pola-tambahan'].includes(hash)?hash:'awal';
 document.querySelectorAll('main>section').forEach(el=>el.hidden=el.id!==tab&&!(el.id==='sources'&&tab==='awal'));
 document.querySelectorAll('nav a').forEach(el=>el.classList.toggle('active',el.hash==='#'+(tab==='pola-tambahan'?'belajar':tab)));
 if(tab==='awal')dashboard();
 if(tab==='bandingkan')compare();
 if(tab==='progres')progress();
 if(tab==='belajar'){
  if(chapter&&chapters[chapter-1])state.chapter=chapter;
  localStorage.setItem('lastChapter',state.chapter);
  renderList();renderLesson();
  lesson.insertAdjacentHTML('beforeend', `<div class="actions">${state.chapter>1?'<a href="#bab-'+(state.chapter-1)+'">← Bab sebelumnya</a>':''} ${state.chapter<60?'<a class="primary" href="#bab-'+(state.chapter+1)+'">Bab berikutnya →</a>':'<a href="#pola-tambahan">Pola tambahan →</a>'}</div>`);
  const current=list.querySelector('.active');
  if(current)list.scrollTop=current.offsetTop-list.offsetTop;
 }
 if(tab==='pola-tambahan')renderSupplement();
 if(tab==='latihan')$('#sessions').innerHTML='<button data-start="all">Mulai 26 soal</button><button data-start="random">10 pola acak</button><button data-start="due" '+(stats().due.length?'':'disabled')+'>Ulang hari ini · '+stats().due.length+'</button>';
 const detail=id&&document.querySelector('.breakdown[data-id="'+id+'"]');
 if(detail)detail.open=true;
 window.scrollTo(0,0);
 if(detail)detail.closest('.pattern').scrollIntoView();
 else if(chapter)lesson.scrollIntoView();
}
document.addEventListener('click',event=>{
 const a=event.target.closest('a');
 if(a&&a.hash===location.hash&&a.getAttribute('href').startsWith('#')){event.preventDefault();route()}
 const b=event.target.closest('button');if(!b)return;
 const d=b.dataset;
 if(d.group){selectedGroup=d.group;pair=groupKeys().slice(0,2);compare()}
 if(d.category){filterError=d.category;progress()}
 if(d.replay)launch([d.replay]);
 if(d.start){
  const keys={all:practiceQuestions.map((_,i)=>'q'+i),due:stats().due,random:[...ids].sort(()=>Math.random()-.5).slice(0,10),errors:[...new Set(historyData.filter(e=>!e.right&&(filterError==='all'||e.category===+filterError)).map(e=>e.k))],group:selectedGroup==="Sebab dan akibat"?causeItems.map((_,i)=>"c"+i):groupKeys(),pair};
  launch(keys[d.start]);
 }
});
$('#bandingkan').onchange=event=>{
 const i=+event.target.dataset.pair;
 if(pair[1-i]===event.target.value)pair.reverse();else pair[i]=event.target.value;
 compare();
};
window.addEventListener('hashchange',route);

// Each highlighted fragment is part of its original example.
const fragments=`용접공입니다|고향은|지도예요|우산이 아니에요|열쇠가 있어요|사무실에|운동해요|잡지를|금요일에|청소했어요|일어납니다|도서관에서|추워요|안 해요|사세요|조용하고|주세요|사과하고|가볍네요|열어 주세요|해야 돼요|닫을게요|지하철로|막혀서|읽을 거예요|못 갔어요|왼쪽으로|기다리세요|쓰고 있어요|작은|살고 싶어요|좁지만|여행할 때|가려고 해요|찍는 것|산책할까요|만들어 보세요|씻어서|보고 있어요|쉴래요|있으면|뛰지 마세요|오니까|씻은 후에|싶은데|있지요|찾으려고|쓰면 돼요|받으러|있기 때문에|앉아도 돼요|추운데|가는|입어 봤어요|쓰고 나서|만들 줄 알아요|결제할 수 있어요|주차하면 안 돼요|자는 것 같아요|외우기 어려워요|편해 보여요|크게|쉬잖아요|꺼내 놓았어요|출근하는 편이에요|있거든요|조용하던데요|쉰다고 했어요|정리합시다|쓸|포장한|확인하겠습니다|늦어도|먹자고 했어요|읽으면서|확인하는 중이에요|쓰라고 했어요|시작하기 전에|타는 대신에|닫았나 봐요|읽거나|예약해야|잃을까 봐|출발하느냐고 물었어요|추울 텐데|닫혔을걸요|확인해야겠어요|들을 수 있도록|갈까 해요|기다리지 말고|일한 적이 있어요|쓰게 했어요|기다리는 동안에|만나기로 했어요|따뜻해졌어요|도와준 덕분에|다니던|옮기느라고|걷다가|온대요|열었다가|해|예약했어야 했는데|배운 지|열었더니|열려 있어요|두도록 하세요|키우기 위해|알려 준 대로|설명할 테니까|넘어질 뻔했어요|도착하자마자|금요일인 줄 알았어요|일하게 됐어요|한국어뿐만 아니라|있으면 좋겠어요|걸리더라도|오는지|잃어버리는 바람에|신청하려면`.split('|');
function markExample(g,n){
 const part=fragments[n];return esc(g.korean).replace(part,'<mark>'+part+'</mark>')
}
const causeItems=[
 ['감기에 ___ 학교에 못 갔어요.','Pilih sebab langsung dengan penghubung berakhiran 서.','걸려서','걸리려고','걸리는 동안','걸린 덕분에'],
 ['바닥이 ___ 조심하세요.','Berikan alasan untuk instruksi langsung.','미끄러우니까','미끄러워서','미끄러운 탓에','미끄럽느라고'],
 ['어제 눈이 많이 ___ 행사가 취소되었습니다.','Laporan formal dengan penanda lampau langsung sebelum penghubung sebab.','왔기 때문에','왔는 바람에','왔느라고','왔는 통에'],
 ['저는 서류를 ___ 점심을 못 먹었어요.','Tekankan kesibukan yang menyita waktu pelaku yang sama.','정리하느라고','정리한 덕분에','정리하자마자','정리하려면'],
 ['전기가 갑자기 ___ 컴퓨터가 꺼졌어요.','Pilih penyebab tak terduga dengan bentuk pewatas yang tepat.','나가는 바람에','나갔는 바람에','나가느라고','나간 덕분에'],
 ['옆방에서 사람들이 ___ 잠을 못 잤어요.','Pilih ungkapan yang menekankan suasana gaduh yang mengganggu.','떠드는 통에','떠들었는 통에','떠든 덕분에','떠드느라고'],
 ['준비가 ___ 발표를 망쳤어요.','Salahkan kurangnya persiapan dengan bentuk kata sifat yang tepat.','부족한 탓에','부족하는 탓에','부족한 덕분에','부족하느라고'],
 ['친구가 길을 ___ 제시간에 도착했어요.','Nyatakan rasa terbantu atas hasil yang baik.','알려 준 덕분에','알려 준 탓에','알려 주는 바람에','알려 주느라고']
];
const causeReasons=[
 ['-려고 menyatakan tujuan. Sakit flu bukan tujuan pergi ke sekolah.','-는 동안 menandai durasi. Kalimat ini meminta alasan.','덕분에 biasanya menandai hasil yang menguntungkan.'],
 ['Untuk alasan yang diikuti perintah langsung, soal EPS memakai -(으)니까.','탓에 menilai sebab dari hasil buruk, bukan memberi instruksi.','미끄럽다 adalah kata sifat. -느라고 menuntut kegiatan.'],
 ['Gunakan 오는 바람에 untuk kejadian tak terduga.','-느라고 tidak menerima -았/었- dan tidak cocok dengan cuaca di sini.','Untuk gangguan yang sedang terjadi gunakan 오는 통에.'],
 ['덕분에 mengarahkan pembaca ke manfaat.','-자마자 berarti segera sesudah, tanpa menekankan kesibukan.','-려면 menyatakan syarat untuk tujuan.'],
 ['Waktu lampau ada pada 꺼졌어요. Gunakan 나가는 sebelum 바람에.','Listrik padam bukan kegiatan pelaku yang menyita waktu.','Hasilnya merugikan, bukan manfaat.'],
 ['떠들다 menjadi 떠드는 sebelum 통에, tanpa -었-.','Tidak dapat tidur adalah akibat buruk.','Orang yang membuat gaduh dan orang yang tidak dapat tidur berbeda.'],
 ['부족하다 adalah kata sifat. Gunakan 부족한.','덕분에 biasanya mengantar hasil positif.','부족하다 bukan kegiatan yang menyita waktu.'],
 ['탓에 menyalahkan penyebab hasil buruk.','바람에 menonjolkan kejadian tak terduga, bukan rasa terbantu.','Pemberi petunjuk dan orang yang tiba berbeda.']
];
function causeQuiz(k){
 const i=+k.slice(1),[sentence,hint,yes,...others]=causeItems[i];
 const options=[yes,...others].sort(()=>Math.random()-.5).map(label=>({label,reason:label===yes?focus[i]:causeReasons[i][others.indexOf(label)]}));
 return {key:k,group:'Sebab dan akibat',prompt:hint+' '+sentence,options,correct:options.findIndex(o=>o.label===yes),model:sentence.replace('___',yes),rule:entry(pattern(k)).contrast}
}

route();
