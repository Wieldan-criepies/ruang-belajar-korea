const state = { chapter: Number(localStorage.getItem("lastChapter")) || 1, filter: 'all', search: '', done: JSON.parse(localStorage.getItem('korean-progress') || '[]') };
const list = document.querySelector('#chapters');
const lesson = document.querySelector('#lesson');
const escapeText = text => String(text).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function renderList() {
  const shown = chapters.filter(c => (state.filter === 'all' || (state.filter === '1' ? c.number <= 30 : c.number > 30)) && JSON.stringify([c,...['a','b'].map(k=>patternBreakdowns[c.number+k])]).toLowerCase().includes(state.search));
  const matches=state.search?extraBreakdowns.map((e,i)=>JSON.stringify(e).toLowerCase().includes(state.search)?`<a class="chapter" href="#pola-x${i}"><small>Tambahan</small>${escapeText(e.form)}</a>`:'').join(''):'';
  list.innerHTML = shown.length ? shown.map(c => `<button class="chapter ${c.number === state.chapter ? 'active' : ''}" data-number="${c.number}"><small>BAB ${String(c.number).padStart(2, '0')} ${state.done.includes(c.number) ? ' · ✓ SELESAI' : ''}</small><b>${escapeText(c.title)}</b></button>`).join('') : matches?'':'<p class="empty">Tidak ada bab yang cocok.</p>';
  list.insertAdjacentHTML('afterbegin',matches);

}

function renderLesson() {
  const c = chapters[state.chapter - 1];
  let done = state.done.includes(c.number);
  const adminNote = c.number >= 57 ? '<p class="vocab">Ringkasan belajar dari edisi buku. Untuk aturan, dokumen, atau cakupan asuransi yang berlaku pada kasusmu, cek <a href="https://www.eps.go.kr/eo/EmployPerSystemInfoM.eo?pageGb=02" target="_blank" rel="noopener">portal EPS</a> atau <a href="https://www.hikorea.go.kr/" target="_blank" rel="noopener">Hi Korea</a>.</p>' : '';
  lesson.innerHTML = `<span class="badge">JILID ${c.number <= 30 ? 1 : 2} · BAB ${String(c.number).padStart(2, '0')}</span><h2>${escapeText(c.title)}</h2><button class="done ${done ? 'marked' : ''}" id="done">${done ? '✓ Sudah dipelajari' : 'Tandai sudah dipelajari'}</button><div class="chapter-jump"> ${c.grammar.map((g,i)=>`<a href="#pola-${c.number}${i?'b':'a'}">${escapeText(g.form)}</a>`).join('')}<button data-jump="jongbo">정보 · Jongbo</button><button data-jump="quick">Latihan</button></div><h3>문법 <span>· Tata bahasa</span></h3>${c.grammar.map((g, index) => `<div class="pattern"><strong lang="ko">${escapeText(g.form)}</strong><p>${escapeText(g.meaning)}</p><p class="example" lang="ko">${markExample(g,(c.number-1)*2+index)}<br><small lang="id">${escapeText(g.translation)}</small></p>${renderBreakdown(patternBreakdowns[c.number + (index ? 'b' : 'a')], c.number * 2 + index, c.number + (index ? 'b' : 'a'))}</div>`).join('')}<h3 id="jongbo">문화와 정보 <span>· Budaya dan informasi</span></h3><h4>${escapeText(c.cultureTitle)}</h4><p>${escapeText(c.culture)}</p><p class="vocab"><strong>Kosakata</strong><br>${escapeText(c.vocabulary)}</p>${adminNote}<div class="quiz" id="quick"><h3>Latihan singkat</h3><p>Apa arti kalimat berikut?</p><strong>${escapeText(c.grammar[0].korean)}</strong><div id="answers"></div><p class="feedback" id="feedback" role="status"></p></div>`;
  document.querySelector('#done').onclick = () => { state.done = done ? state.done.filter(n => n !== c.number) : [...state.done, c.number]; localStorage.setItem('korean-progress', JSON.stringify(state.done)); renderList(); document.querySelector('#done').textContent = done ? 'Tandai sudah dipelajari' : '✓ Sudah dipelajari'; document.querySelector('#done').classList.toggle('marked',!done); done = !done; };
  const options = [c.grammar[0].translation, chapters[c.number % 60].grammar[0].translation, chapters[(c.number + 10) % 60].grammar[0].translation].sort(() => Math.random() - .5);
  document.querySelector('#answers').innerHTML = options.map((a,i) => `<button class="answer" data-answer="${i}">${escapeText(a)}</button>`).join('');
  lesson.querySelectorAll('#answers [data-answer]').forEach(button => button.onclick = () => { const correct = options[Number(button.dataset.answer)] === c.grammar[0].translation; record('t'+c.number,correct,button.textContent); button.disabled=true; button.classList.add(correct ? 'correct' : 'wrong'); document.querySelector('#feedback').textContent = correct ? 'Benar! Coba ucapkan kalimatnya sekali lagi.' : 'Belum tepat. Baca contoh di atas lalu coba lagi.'; if (correct) lesson.querySelectorAll('#answers [data-answer]').forEach(b => b.disabled = true); });
}
list.addEventListener('click', e => {
  const button=e.target.closest('[data-number]');
  if(button) go('bab-'+button.dataset.number);
});
document.querySelector('#search').addEventListener('input', e => { state.search = e.target.value.trim().toLowerCase(); renderList(); });
document.querySelectorAll('.filter').forEach(button => button.onclick = () => { state.filter = button.dataset.filter; document.querySelectorAll('.filter').forEach(b => b.classList.toggle('active', b === button)); renderList(); });

lesson.addEventListener('click',e=>{const b=e.target.closest('[data-jump]');if(b)document.getElementById(b.dataset.jump).scrollIntoView();});
