{
  const NAV = [
    ['works.html', 'Работы'],
    ['media.html', 'Публикации'],
    ['prices.html', 'Услуги'],
    ['reviews.html', 'Отзывы'],
    ['contacts.html', 'Контакты']
  ];
  const here = location.pathname.split('/').pop() || 'index.html';

  const hd = document.createElement('header');
  hd.className = 'hd';
  hd.innerHTML = `<div class="wrap">
    <a class="logo" href="index.html#site" style="display:flex;align-items:center;gap:10px"><svg width="22" height="22" viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="7" aria-hidden="true"><circle cx="100" cy="100" r="88"/>${irisPaths(100)}</svg><span style="font-size:13px;letter-spacing:.32em">MAJORS IVAN</span></a>
    <nav class="nav" id="nav">${NAV.map(([h, t]) => `<a href="${h}"${h === here ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>
    <button class="burger" id="burger" aria-label="Меню">Меню</button>
  </div>`;
  document.body.prepend(hd);
  if (here === 'index.html') hd.classList.add('home');
  const nav = document.getElementById('nav'), burger = document.getElementById('burger');
  burger.addEventListener('click', () => { nav.classList.toggle('o'); burger.textContent = nav.classList.contains('o') ? 'Закрыть' : 'Меню'; });

  const ft = document.createElement('footer');
  ft.className = 'ft';
  ft.innerHTML = `<span>© ${new Date().getFullYear()} Иван Майоров, Москва</span>
    <div><a href="${SITE.tel}">${SITE.phone}</a><a href="mailto:${SITE.mail}">${SITE.mail}</a><a href="${SITE.vk}">ВКонтакте</a></div>`;
  document.body.append(ft);

  /* каждая ссылка открывается в новой вкладке */
  const blank = root => root.querySelectorAll('a[href]').forEach(a => { if (a.target !== '_blank') { a.target = '_blank'; a.rel = 'noopener'; } });
  blank(document);
  new MutationObserver(() => blank(document)).observe(document.body, { childList: true, subtree: true });

  /* плавное появление фото после загрузки */
  fadeIn(document);

  /* аккордеон: открывается плавно, предыдущий пункт закрывается сам */
  const D = 'cubic-bezier(.2,.7,.2,1)';
  const shut = d => {
    if (!d.open) return;
    const a = d.querySelector('.txt'), h = a.offsetHeight;
    a.animate([{ height: h + 'px', opacity: 1 }, { height: '0px', opacity: 0 }], { duration: 450, easing: D }).onfinish = () => { d.open = false; };
    d.classList.remove('on');
  };
  document.querySelectorAll('.faq details').forEach(d => {
    const a = d.querySelector('.txt');
    a.style.overflow = 'hidden';
    d.querySelector('summary').addEventListener('click', e => {
      e.preventDefault();
      if (d.open) return shut(d);
      d.closest('.faq').querySelectorAll('details[open]').forEach(o => o !== d && shut(o));
      d.open = true; d.classList.add('on');
      const h = a.offsetHeight;
      a.animate([{ height: '0px', opacity: 0 }, { height: h + 'px', opacity: 1 }], { duration: 550, easing: D });
    });
  });

  /* ===== запись на съёмку ===== */
  const TARIFFS = {
    'Портрет': PRICES.portrait.map(p => p[0] + ' — ' + p[1]),
    'Репортаж': PRICES.report.map(p => p[0] + ' — ' + p[1]),
    'Другое': ['Обсудим индивидуально']
  };
  const bk = document.createElement('div');
  bk.className = 'bk'; bk.id = 'bk'; bk.setAttribute('aria-hidden', 'true');
  bk.innerHTML = `<div class="bk-bg" data-close></div>
  <form class="bk-p" id="bkForm" novalidate>
    <div class="bk-h"><b>Запись</b><button type="button" class="bk-x" data-close aria-label="Закрыть">Закрыть</button></div>
    <p class="mute">Расскажите коротко об идее — я отвечу в течение дня и предложу время.</p>
    <fieldset><legend>Что снимаем</legend><div class="chips" id="bkType">${Object.keys(TARIFFS).map((t, i) => `<label><input type="radio" name="type" value="${t}"${i ? '' : ' checked'}><span>${t}</span></label>`).join('')}</div></fieldset>
    <label class="f"><span>Тариф</span><select id="bkTariff"></select></label>
    <div class="two"><label class="f"><span>Дата</span><input type="date" id="bkDate"></label>
    <label class="f"><span>Имя</span><input id="bkName" autocomplete="name" placeholder=""></label></div>
    <label class="f"><span>Телефон или ВКонтакте</span><input id="bkContact" autocomplete="tel" placeholder="+7 … или vk.com/…"></label>
    <label class="f"><span>Идея и место</span><textarea id="bkMsg" rows="3" placeholder=""></textarea></label>
    <p class="bk-err" id="bkErr" role="alert"></p>
    <div class="bk-send">
      <a class="b1" id="bkMail" href="#">Отправить письмом</a>
      <a class="b2" id="bkVk" href="${SITE.vk}">Написать в ВКонтакте</a>
      <a class="b2" href="${SITE.tel}">${SITE.phone}</a>
    </div>
    <p class="mute bk-note" id="bkNote"></p>
  </form>`;
  document.body.append(bk);
  const $b = id => document.getElementById(id);
  const fill = () => { const t = bk.querySelector('input[name=type]:checked').value; $b('bkTariff').innerHTML = TARIFFS[t].map(x => `<option>${esc(x)}</option>`).join(''); };
  bk.querySelectorAll('input[name=type]').forEach(r => r.addEventListener('change', fill)); fill();
  const today = new Date(); $b('bkDate').min = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  /* черновик заявки сохраняется в браузере гостя */
  const KEY = 'ms-booking';
  try { const d = JSON.parse(localStorage.getItem(KEY) || '{}'); ['bkName', 'bkContact', 'bkMsg', 'bkDate'].forEach(i => d[i] && ($b(i).value = d[i])); } catch (e) {}
  bk.addEventListener('input', () => { try { localStorage.setItem(KEY, JSON.stringify(Object.fromEntries(['bkName', 'bkContact', 'bkMsg', 'bkDate'].map(i => [i, $b(i).value])))); } catch (e) {} });
  const text = () => {
    const t = bk.querySelector('input[name=type]:checked').value, d = $b('bkDate').value;
    return ['Здравствуйте, Иван! Хочу записаться на съёмку.', `Съёмка: ${t}, ${$b('bkTariff').value}`, d ? `Дата: ${d.split('-').reverse().join('.')}` : 'Дата: обсудим', `Имя: ${$b('bkName').value.trim()}`, `Связь: ${$b('bkContact').value.trim()}`, $b('bkMsg').value.trim() ? `Пожелания: ${$b('bkMsg').value.trim()}` : ''].filter(Boolean).join('\n');
  };
  const ok = () => { const bad = !$b('bkName').value.trim() || !$b('bkContact').value.trim(); $b('bkErr').textContent = bad ? 'Укажите имя и как с вами связаться.' : ''; return !bad; };
  const upd = () => { $b('bkMail').href = `mailto:${SITE.mail}?subject=${encodeURIComponent('Запись на съёмку')}&body=${encodeURIComponent(text())}`; };
  bk.addEventListener('input', upd); bk.addEventListener('change', upd); upd();
  $b('bkMail').addEventListener('click', e => { if (!ok()) e.preventDefault(); });
  $b('bkVk').addEventListener('click', e => {
    if (!ok()) return e.preventDefault();
    navigator.clipboard?.writeText(text()).then(() => { $b('bkNote').textContent = 'Текст скопирован — вставьте его в сообщение.'; }).catch(() => {});
  });
  const open = (type, tariff) => {
    if (type) { const r = bk.querySelector(`input[value="${type}"]`); if (r) { r.checked = true; fill(); } }
    if (tariff) [...$b('bkTariff').options].forEach((o, i) => { if (o.text.startsWith(tariff)) $b('bkTariff').selectedIndex = i; });
    upd(); bk.classList.add('o'); bk.setAttribute('aria-hidden', 'false'); document.body.classList.add('locked');
    setTimeout(() => $b('bkName').focus({ preventScroll: true }), 400);
  };
  const close = () => { bk.classList.remove('o'); bk.setAttribute('aria-hidden', 'true'); document.body.classList.remove('locked'); };
  bk.addEventListener('click', e => { if (e.target.closest('[data-close]')) close(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && bk.classList.contains('o')) close(); });
  bk.querySelector('form').addEventListener('submit', e => e.preventDefault());
  window.openBooking = open;
  /* кнопки «Записаться»: в шапке, плавающая на телефоне и любые с data-book */
  const hb = document.createElement('button'); hb.className = 'book-btn'; hb.textContent = 'Записаться';
  hd.querySelector('.wrap').insertBefore(hb, burger);
  const fb = document.createElement('button'); fb.className = 'book-fab'; fb.textContent = 'Записаться на съёмку →';
  document.body.append(fb);
  document.addEventListener('click', e => { const t = e.target.closest('.book-btn,.book-fab,[data-book]'); if (t) { e.preventDefault(); open(t.dataset.type, t.dataset.tariff); } });
}
