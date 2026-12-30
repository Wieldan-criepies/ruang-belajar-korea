// Personal data stays in the current browser.
const notebook=JSON.parse(localStorage.getItem('korean-notes-v1')||'{}');
const panel=document.querySelector('#tools');
const content=panel.querySelector('article');
const safe=escapeText;
const saved=k=>!!notebook[k]?.star;
const personal=k=>notebook[k]?.note||'';
function writeItem(k,values){
 notebook[k]={...notebook[k],...values};
 localStorage.setItem('korean-notes-v1',JSON.stringify(notebook));
}
function patternTools(k){
 return `<div class="pattern-tools" data-tool-id="${k}">
 <button data-star aria-pressed="${saved(k)}">${saved(k)?'★ Favorit':'☆ Favorit'}</button>
 <button data-pad>${personal(k)?'Catatanku':'Catatan'}</button>
 <button data-voice>Dengar</button></div>`;
}
function openPanel(name,html){
 panel.querySelector('h2').textContent=name;
 content.innerHTML=html;
 if(!panel.open)panel.showModal();
 panel.scrollTop=0;
}
const describe=k=>readings[k][0][5];
const chapterName=k=>k.startsWith('x')?'Tambahan '+(+k[1]+1):'Bab '+parseInt(k);
function library(filter='Semua'){
 const level=stats().level;
 const labels=['Belum dicoba','Belajar','Dikuasai'];
 const status=k=>level[k]===0?'Ulangi':labels[level[k]||0];
 openPanel('Kamus pola',`<input id="lookup" type="search" placeholder="Cari Hangul, arti, atau nomor bab…" aria-label="Cari pola" autocomplete="off">
 <div class="tools-filters">${['Semua','Favorit','Catatan',...labels,'Ulangi'].map(a=>`<button data-view="${a}">${a}</button>`).join('')}</div>
 <small role="status"></small><div id="results"></div>`);
 const field=content.querySelector('input');
 function listMatches(){
  const query=field.value.trim().toLowerCase().replace(/[\s-]/g,'');
  const hits=ids.filter(k=>(filter==='Semua'||(filter==='Favorit'&&saved(k))||(filter==='Catatan'&&personal(k))||filter===status(k))&&
   [title(k),chapterName(k),...readings[k].map(v=>v[5]),entry(k).structure,personal(k)].join(' ').toLowerCase().replace(/[\s-]/g,'').includes(query));
  content.querySelector('small').textContent=hits.length+' dari '+ids.length+' pola';
  content.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===filter));
  content.querySelector('#results').innerHTML=hits.map(k=>`<a class="result" href="#pola-${k}"><span><b>${saved(k)?'★ ':''}${safe(title(k))}</b> · ${chapterName(k)}<small>${safe(filter==='Catatan'?personal(k):describe(k))}</small></span><small data-level="${status(k)}">${status(k)}</small></a>`).join('')||'<p>Belum ada pola yang cocok. Coba filter lain atau simpan favorit dari halaman pola.</p>';
 }
 content.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{filter=b.dataset.view;listMatches()});
 field.oninput=listMatches;
 listMatches();
 field.focus();
}
function alongside(){
 const options=ids.map(k=>`<option value="${k}">${chapterName(k)} · ${safe(title(k))}</option>`).join('');
 openPanel('Bandingkan pola',`<div class="pair-tools">${[1,2,3].map(i=>`<label>Pola ${i}<select>${i===3?'<option value="">Opsional</option>':''}${options}</select></label>`).join('')}</div><div id="comparison"></div>`);
 const selects=[...content.querySelectorAll('select')];
 selects[0].value='50a';selects[1].value='38a';
 function show(){
 const keys=[...new Set(selects.map(x=>x.value).filter(Boolean))];
 content.querySelector('#comparison').innerHTML=keys.length<2?'<p>Pilih dua pola berbeda.</p>':`<div class="compare-scroll"><table><thead><tr>${keys.map(k=>`<th><a href="#pola-${k}">${safe(title(k))} ↗</a></th>`).join('')}</tr></thead><tbody>${[['Fungsi',k=>readings[k].map(v=>v[5]).join(' • ')],['Struktur',k=>entry(k).structure],['Konteks',k=>entry(k).context],['Contoh',k=>readings[k][0].slice(6,8).join(' — ')],['Cara memilih',k=>entry(k).contrast]].map(([label,fn])=>`<tr><th colspan="${keys.length}">${label}</th></tr><tr>${keys.map(k=>`<td>${safe(fn(k))}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
 }
 selects.forEach(el=>el.onchange=show);show();
}
function timerPractice(){
 openPanel('Simulasi tata bahasa', '<p>10 soal acak dari latihanmu · 10 menit · target 100%. Ini simulasi pribadi. Jawaban kosong dihitung salah. Hasil disimpan saat waktu habis atau kamu menyelesaikan sesi.</p><button class="primary">Mulai simulasi</button>');
 content.querySelector('button').onclick=()=>{
 const pool=practiceQuestions.map((q,i)=>({...q,id:'q'+i}));
 const qs=Array.from({length:10},()=>pool.splice(Math.floor(Math.random()*pool.length),1)[0]);
 const end=Date.now()+600000;
 let index=0,answers=[],done=false;
 function finish(){
 if(done)return;
 done=true;clearInterval(timer);
 const score=qs.filter((q,i)=>q.correct===answers[i]).length;
 openPanel('Skor '+score*10+'% · '+score+'/10',qs.map((q,i)=>{
 const choice=q.options[answers[i]];
 record(q.id,q.correct===answers[i],choice?.label||'Kosong');
 return `<details><summary>${i+1}. ${q.correct===answers[i]?'Benar':'Perlu diulang'} · ${safe(q.group)}</summary><p>${safe(q.prompt)}</p><p>Pilihanmu · ${safe(choice?.label||'Kosong')}</p><p>Jawaban · ${safe(q.options[q.correct].label)}</p><p>${safe(q.rule)}</p></details>`;
 }).join('')+'<button data-tools="timer">Ulang simulasi</button>');
 if(location.hash==='#progres')progress();else if(!location.hash||location.hash==='#awal')dashboard();
 }
 function tick(){
 const left=Math.ceil((end-Date.now())/1000);
 if(left<=0)return finish();
 content.querySelector('time').textContent=Math.floor(left/60)+':'+String(left%60).padStart(2,'0');
 }
 function question(){
 const q=qs[index];
 content.innerHTML=`<b>Soal ${index+1} / 10</b> · <time></time><p>${safe(q.prompt)}</p>${q.options.map((o,n)=>`<button class="answer" data-pick="${n}">${safe(o.label)}</button>`).join('')}<small>Menutup jendela mengakhiri simulasi tanpa menyimpan hasil.</small>`;
 content.querySelectorAll('button').forEach(b=>b.onclick=()=>{
 if(Date.now()>=end)return finish();
 answers.push(+b.dataset.pick);
 if(++index===10)finish();else question();
 });panel.scrollTop=0;tick();
 }
 const timer=setInterval(tick,500);
 panel.addEventListener('close',()=>clearInterval(timer),{once:true});
 question();
 };
}
panel.querySelector('[data-close]').onclick=()=>panel.close();
panel.addEventListener('click',e=>{if(e.target.closest('a'))panel.close()});
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.tools) return ({library:()=>library(),favorites:()=>library('Favorit'),compare:alongside,timer:timerPractice})[b.dataset.tools]();
 const k=b.closest('[data-tool-id]')?.dataset.toolId;if(!k)return;
 if(b.hasAttribute('data-star')){
 writeItem(k,{star:!saved(k)});b.setAttribute('aria-pressed',saved(k));b.textContent=saved(k)?'★ Favorit':'☆ Favorit';
 }
 if(b.hasAttribute('data-pad')){
 openPanel('Catatan · '+title(k),`<textarea rows="7" aria-label="Catatan pribadi" placeholder="Tulis contoh atau pertanyaanmu…">${safe(personal(k))}</textarea><small role="status">Tersimpan otomatis di browser ini.</small>`);
 const area=content.querySelector('textarea');area.focus();
 area.oninput=()=>{try{writeItem(k,{note:area.value});b.textContent=area.value?'Catatanku':'Catatan'}catch{content.querySelector('small').textContent='Penyimpanan gagal. Salin catatan sebelum menutup.'}};
 }
 if(b.hasAttribute('data-voice')){
 const voice=window.speechSynthesis;
 const text=k.startsWith('x')?readings[k][0][6]:chapters[parseInt(k)-1].grammar[k.endsWith('b')?1:0].korean;
 if(!voice)return b.textContent='Audio tidak tersedia';
 voice.cancel();const speech=new SpeechSynthesisUtterance(text);speech.lang='ko-KR';speech.rate=.85;
 speech.onend=()=>b.textContent='Dengar';speech.onerror=()=>b.textContent='Suara Korea tidak tersedia';
 b.textContent='Memutar…';voice.speak(speech);
 }
});
if('serviceWorker' in navigator && window.isSecureContext)navigator.serviceWorker.register('./offline.js').catch(()=>{});
