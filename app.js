const state = { chapter: 1, filter: 'all', search: '', done: JSON.parse(localStorage.getItem('korean-progress') || '[]') };
const list = document.querySelector('#chapters');
const lesson = document.querySelector('#lesson');
const escapeText = text => String(text).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function renderList() {
  const shown = chapters.filter(c => (state.filter === 'all' || (state.filter === '1' ? c.number <= 30 : c.number > 30)) && JSON.stringify(c).toLowerCase().includes(state.search));
  list.innerHTML = shown.length ? shown.map(c => `<button class="chapter ${c.number === state.chapter ? 'active' : ''}" data-number="${c.number}"><small>BAB ${String(c.number).padStart(2, '0')} ${state.done.includes(c.number) ? ' · ✓ SELESAI' : ''}</small><b>${escapeText(c.title)}</b></button>`).join('') : '<p class="empty">Tidak ada bab yang cocok.</p>';
  document.querySelector('#progress-count').textContent = `${state.done.length} / 60`;
}

function renderLesson() {
  const c = chapters[state.chapter - 1];
  const done = state.done.includes(c.number);
  lesson.innerHTML = `<span class="badge">JILID ${c.number <= 30 ? 1 : 2} · BAB ${String(c.number).padStart(2, '0')}</span><h2>${escapeText(c.title)}</h2><button class="done ${done ? 'marked' : ''}" id="done">${done ? '✓ Sudah dipelajari' : 'Tandai sudah dipelajari'}</button><h3>문법 <span>· Tata bahasa</span></h3>${c.grammar.map(g => `<div class="pattern"><strong>${escapeText(g.form)}</strong><p>${escapeText(g.meaning)}</p><p class="example">${escapeText(g.korean)}<br><small>${escapeText(g.translation)}</small></p></div>`).join('')}<h3>문화와 정보 <span>· Budaya dan informasi</span></h3><h4>${escapeText(c.cultureTitle)}</h4><p>${escapeText(c.culture)}</p><p class="vocab"><strong>Kosakata</strong><br>${escapeText(c.vocabulary)}</p><div class="quiz"><h3>Latihan singkat</h3><p>Apa arti kalimat berikut?</p><strong>${escapeText(c.grammar[0].korean)}</strong><div id="answers"></div><p class="feedback" id="feedback" role="status"></p></div>`;
  if (c.number === 1) {
    lesson.querySelector('.pattern').insertAdjacentHTML('afterend', `<div class="pattern"><strong>Memahami perkenalan formal</strong><p>Tambahkan <b>입니다</b> setelah kata benda untuk menyatakan identitas. Untuk bertanya secara formal, gunakan <b>입니까?</b> Pola ini sering muncul dalam perkenalan dan situasi resmi.</p><p class="example">저는 인도네시아 사람입니다.<br><small>Saya orang Indonesia.</small></p><p class="example">학생입니까?<br><small>Apakah Anda seorang pelajar?</small></p></div>`);
    lesson.querySelectorAll('.pattern')[2].insertAdjacentHTML('afterend', `<div class="pattern"><strong>Memilih 은 atau 는</strong><p>Tambahkan <b>은</b> setelah suku kata yang berakhir dengan konsonan atau batchim, seperti 이름은. Tambahkan <b>는</b> setelah suku kata yang berakhir dengan vokal, seperti 저는. Partikel ini menandai hal yang sedang dibicarakan.</p><p class="example">이름은 민수입니다.<br><small>Nama saya Minsu.</small></p><p class="example">저는 학생입니다.<br><small>Saya seorang pelajar.</small></p><p>Latihan mandiri: tulis perkenalan dua kalimat tentang nama dan pekerjaanmu menggunakan pola di atas.</p></div>`);
  }
  document.querySelector('#done').onclick = () => { state.done = done ? state.done.filter(n => n !== c.number) : [...state.done, c.number]; localStorage.setItem('korean-progress', JSON.stringify(state.done)); renderList(); renderLesson(); };
  const options = [c.grammar[0].translation, chapters[c.number % 60].grammar[0].translation, chapters[(c.number + 10) % 60].grammar[0].translation].sort(() => Math.random() - .5);
  document.querySelector('#answers').innerHTML = options.map((a,i) => `<button class="answer" data-answer="${i}">${escapeText(a)}</button>`).join('');
  document.querySelectorAll('.answer').forEach(button => button.onclick = () => { const correct = options[Number(button.dataset.answer)] === c.grammar[0].translation; button.classList.add(correct ? 'correct' : 'wrong'); document.querySelector('#feedback').textContent = correct ? 'Benar! Coba ucapkan kalimatnya sekali lagi.' : 'Belum tepat. Baca contoh di atas lalu coba lagi.'; if (correct) document.querySelectorAll('.answer').forEach(b => b.disabled = true); });
}
list.addEventListener('click', e => { const button = e.target.closest('[data-number]'); if (button) { state.chapter = Number(button.dataset.number); renderList(); renderLesson(); if (window.innerWidth < 720) lesson.scrollIntoView({behavior:'smooth'}); } });
document.querySelector('#search').addEventListener('input', e => { state.search = e.target.value.trim().toLowerCase(); renderList(); });
document.querySelectorAll('.filter').forEach(button => button.onclick = () => { state.filter = button.dataset.filter; document.querySelectorAll('.filter').forEach(b => b.classList.toggle('active', b === button)); renderList(); });
renderList(); renderLesson();
