const EC = (() => {
  const courses = [
    { id: 'web-foundations', title: 'Web Design Foundations', ru: 'Основы веб-дизайна', category: 'Programming', mode: 'Online', age: '13–17', level: 'Beginner', price: 460, oldPrice: 590, rating: 4.9, students: 1240, duration: '8 weeks', cover: 'web', symbol: '</>', description: 'Build colourful, responsive websites with HTML and CSS from the ground up.' },
    { id: 'robotics-lab', title: 'Junior Robotics Lab', ru: 'Лаборатория юной робототехники', category: 'Robotics', mode: 'Hybrid', age: '10–14', level: 'Beginner', price: 620, oldPrice: 750, rating: 4.8, students: 680, duration: '10 weeks', cover: 'robotics', symbol: '⚙', description: 'Design, build and program real robots through practical team challenges.' },
    { id: 'english-confidence', title: 'English with Confidence', ru: 'Английский с уверенностью', category: 'English', mode: 'Online', age: '8–12', level: 'Intermediate', price: 390, oldPrice: 0, rating: 4.9, students: 2150, duration: '6 weeks', cover: 'english', symbol: 'Aa', description: 'Speak naturally, grow your vocabulary and enjoy live guided practice.' },
    { id: 'math-mastery', title: 'Mathematics Mastery', ru: 'Мастерство математики', category: 'Mathematics', mode: 'Offline', age: '13–17', level: 'Advanced', price: 520, oldPrice: 650, rating: 4.7, students: 430, duration: '12 weeks', cover: 'math', symbol: 'π', description: 'Turn difficult concepts into clear, repeatable problem-solving skills.' },
    { id: 'scratch-stories', title: 'Creative Coding with Scratch', ru: 'Творческое программирование Scratch', category: 'Programming', mode: 'Online', age: '8–12', level: 'Beginner', price: 330, oldPrice: 410, rating: 4.8, students: 970, duration: '5 weeks', cover: 'scratch', symbol: '◆', description: 'Create games and interactive stories while learning core coding ideas.' },
    { id: 'python-explorer', title: 'Python Explorer', ru: 'Исследователь Python', category: 'Programming', mode: 'Hybrid', age: '13–17', level: 'Intermediate', price: 580, oldPrice: 0, rating: 4.9, students: 1560, duration: '9 weeks', cover: 'python', symbol: 'Py', description: 'Solve practical problems and build your first useful Python projects.' }
  ];

  const coverImages = {
    web: 'assets/images/course-programming.webp',
    python: 'assets/images/course-programming.webp',
    scratch: 'assets/images/course-programming.webp',
    robotics: 'assets/images/course-robotics.webp',
    english: 'assets/images/course-english.webp',
    math: 'assets/images/course-mathematics.webp'
  };

  const translations = {
    en: {
      nav_home: 'Home', nav_courses: 'Courses', nav_programs: 'Programs', nav_about: 'About', nav_login: 'Log in', nav_dashboard: 'Dashboard',
      hero_eyebrow: 'Learn without borders', hero_title: 'Skills that open a world of <span>possibility.</span>', hero_text: 'Live, practical learning in English and Russian for curious young minds. Learn with expert teachers, build real projects and earn credentials that matter.', hero_browse: 'Explore courses', hero_trial: 'Watch a free lesson',
      categories_eyebrow: 'Find your path', categories_title: 'What do you want to discover?', courses_eyebrow: 'Student favourites', courses_title: 'Learn something brilliant', view_all: 'View all courses',
      why_eyebrow: 'The English Campus way', why_title: 'Learning designed around real progress', cta_title: 'Ready to start building your future?', cta_text: 'Choose your first course and join a welcoming global learning community.', cta_button: 'Browse the catalogue',
      catalogue_title: 'Find your next favourite subject', catalogue_text: 'Explore expert-led classes for every interest, age and skill level.', search_placeholder: 'Search courses, subjects or skills…', search_button: 'Search', filters: 'Filters', clear_all: 'Clear all', results: 'courses found', add_cart: 'Add to cart', selected: 'Selected', details: 'View course',
      footer_text: 'A bilingual learning campus for ambitious young people, wherever they are.',
      cart_title: 'Your study list', cart_empty: 'Your study list is empty.', cart_browse: 'Browse courses', subtotal: 'Subtotal', tax: 'Tax', total: 'Total', checkout: 'Proceed to checkout',
      login_title: 'Welcome back', register_title: 'Create your account', email: 'Email address', password: 'Password', login: 'Log in', register: 'Create account'
    },
    ru: {
      nav_home: 'Главная', nav_courses: 'Курсы', nav_programs: 'Программы', nav_about: 'О нас', nav_login: 'Войти', nav_dashboard: 'Кабинет',
      hero_eyebrow: 'Учитесь без границ', hero_title: 'Навыки, открывающие мир <span>возможностей.</span>', hero_text: 'Практическое обучение на английском и русском языках для любознательных учеников. Учитесь у экспертов, создавайте проекты и получайте сертификаты.', hero_browse: 'Смотреть курсы', hero_trial: 'Бесплатный урок',
      categories_eyebrow: 'Выберите свой путь', categories_title: 'Что вы хотите открыть?', courses_eyebrow: 'Выбор учеников', courses_title: 'Изучите что-то удивительное', view_all: 'Все курсы',
      why_eyebrow: 'Подход English Campus', why_title: 'Обучение для реального прогресса', cta_title: 'Готовы строить своё будущее?', cta_text: 'Выберите первый курс и присоединяйтесь к международному сообществу.', cta_button: 'Каталог курсов',
      catalogue_title: 'Найдите новый любимый предмет', catalogue_text: 'Курсы с экспертами для разных интересов, возрастов и уровней.', search_placeholder: 'Поиск курсов, предметов и навыков…', search_button: 'Искать', filters: 'Фильтры', clear_all: 'Очистить', results: 'курсов найдено', add_cart: 'В корзину', selected: 'Выбрано', details: 'О курсе',
      footer_text: 'Двуязычный учебный кампус для амбициозной молодёжи по всему миру.',
      cart_title: 'Ваш список обучения', cart_empty: 'Ваш список обучения пуст.', cart_browse: 'Смотреть курсы', subtotal: 'Подытог', tax: 'Налог', total: 'Итого', checkout: 'Перейти к оплате',
      login_title: 'С возвращением', register_title: 'Создайте аккаунт', email: 'Электронная почта', password: 'Пароль', login: 'Войти', register: 'Создать аккаунт'
    }
  };

  const money = value => new Intl.NumberFormat(getLanguage() === 'ru' ? 'ru-RU' : 'en-GH', { style: 'currency', currency: getLanguage() === 'ru' ? 'RUB' : 'GHS', maximumFractionDigits: 0 }).format(getLanguage() === 'ru' ? Math.round(value * 7.3) : value);
  const escapeHTML = value => String(value).replace(/[&<>'"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[char]);
  const getLanguage = () => localStorage.getItem('ec-language') || ((navigator.language || '').toLowerCase().startsWith('ru') ? 'ru' : 'en');
  const cart = () => JSON.parse(localStorage.getItem('ec-cart') || '[]');
  const setCart = items => { localStorage.setItem('ec-cart', JSON.stringify([...new Set(items)])); updateCartCount(); };

  function applyLanguage(language) {
    const lang = translations[language] ? language : 'en';
    localStorage.setItem('ec-language', lang);
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const text = translations[lang][el.dataset.i18n];
      if (text !== undefined) el.innerHTML = text;
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const text = translations[lang][el.dataset.i18nPlaceholder];
      if (text !== undefined) el.placeholder = text;
    });
    document.querySelectorAll('[data-lang]').forEach(el => { const active = el.dataset.lang === lang; el.classList.toggle('active', active); el.setAttribute('aria-pressed', String(active)); });
    renderCatalogue(); renderCart(); updateCourseLanguage();
  }

  function cardHTML(course, compact = false) {
    const title = getLanguage() === 'ru' ? course.ru : course.title;
    const inCart = cart().includes(course.id);
    return `<article class="course-card" data-category="${course.category}" data-mode="${course.mode}" data-age="${course.age}" data-level="${course.level}" data-price="${course.price}">
      <a href="course.html?id=${course.id}" class="course-cover ${course.cover}" aria-label="${title}">
        <img class="course-image" src="${coverImages[course.cover]}" alt="" loading="lazy"><span class="course-shade"></span>
        <span class="cover-pattern"></span><span class="cover-symbol">${course.symbol}</span>
        <span class="pill-row"><span class="pill">${course.category}</span><span class="pill">${course.mode}</span></span>
      </a>
      <div class="course-body">
        <div class="rating">★ ${course.rating} · ${course.students.toLocaleString()} learners</div>
        <h3><a href="course.html?id=${course.id}">${title}</a></h3>
        <p>${course.description}</p>
        <div class="course-meta"><span class="price">${money(course.price)} ${course.oldPrice ? `<del>${money(course.oldPrice)}</del>` : ''}</span>
          <button class="btn btn-sm ${inCart ? 'btn-ghost' : 'btn-primary'} add-cart" data-course="${course.id}">${inCart ? translations[getLanguage()].selected : translations[getLanguage()].add_cart}</button></div>
      </div></article>`;
  }

  function renderFeatured() {
    const el = document.querySelector('[data-featured-courses]');
    if (el) el.innerHTML = courses.slice(0, 3).map(c => cardHTML(c)).join('');
  }

  function renderCatalogue() {
    const grid = document.querySelector('[data-course-grid]');
    if (!grid) return;
    const search = (document.querySelector('#courseSearch')?.value || '').trim().toLowerCase();
    const checked = [...document.querySelectorAll('.filters input:checked')].map(el => ({ type: el.name, value: el.value }));
    const maxPrice = Number(document.querySelector('#priceRange')?.value || 1000);
    const filtered = courses.filter(c => {
      const searchable = `${c.title} ${c.ru} ${c.description} ${c.category}`.toLowerCase();
      const groups = checked.reduce((obj, f) => ((obj[f.type] ||= []).push(f.value), obj), {});
      return searchable.includes(search) && c.price <= maxPrice && Object.entries(groups).every(([key, vals]) => vals.includes(c[key]));
    });
    const sort = document.querySelector('[data-course-sort]')?.value || 'popular';
    if (sort === 'price') filtered.sort((a, b) => a.price - b.price);
    else if (sort === 'newest') filtered.reverse();
    else filtered.sort((a, b) => b.students - a.students);
    grid.innerHTML = filtered.length ? filtered.map(c => cardHTML(c)).join('') : `<div class="empty-state"><h3>No courses found</h3><p class="muted">Try different keywords or remove a filter.</p></div>`;
    const count = document.querySelector('[data-result-count]');
    if (count) count.textContent = `${filtered.length} ${translations[getLanguage()].results}`;
    document.querySelectorAll('[data-result-short]').forEach(el => { el.textContent = filtered.length; });
    const filterCount = checked.length + (maxPrice < 1000 ? 1 : 0);
    document.querySelectorAll('[data-filter-count]').forEach(el => { el.textContent = filterCount; el.classList.toggle('hide', filterCount === 0); });
    renderChips(checked, maxPrice);
  }

  function renderChips(checked, maxPrice) {
    const wrap = document.querySelector('[data-filter-chips]'); if (!wrap) return;
    const chips = checked.map(f => `<span class="chip">${f.value}<button data-remove-filter="${f.type}|${f.value}" aria-label="Remove filter">×</button></span>`);
    if (maxPrice < 1000) chips.push(`<span class="chip">≤ ${money(maxPrice)}<button data-reset-price aria-label="Remove price filter">×</button></span>`);
    wrap.innerHTML = chips.join('');
  }

  function addToCart(id) {
    const current = cart();
    if (!current.includes(id)) { setCart([...current, id]); toast(getLanguage() === 'ru' ? 'Курс добавлен в корзину' : 'Course added to your study list'); }
    renderFeatured(); renderCatalogue(); updateCourseButton();
  }

  function removeFromCart(id) { setCart(cart().filter(item => item !== id)); renderCart(); renderFeatured(); }
  function updateCartCount() { document.querySelectorAll('[data-cart-count]').forEach(el => { el.textContent = cart().length; el.classList.toggle('hide', cart().length === 0); }); }

  function renderCart() {
    const list = document.querySelector('[data-cart-list]'); if (!list) return;
    const items = cart().map(id => courses.find(c => c.id === id)).filter(Boolean);
    list.innerHTML = items.length ? items.map(c => `<div class="cart-item"><div class="cart-thumb">${c.symbol}</div><div><span class="pill" style="color:var(--brand);background:#eaf2ff">${c.category}</span><h3>${getLanguage() === 'ru' ? c.ru : c.title}</h3><span class="muted small">${c.duration} · ${c.mode}</span></div><div><strong>${money(c.price)}</strong><button class="remove-btn" data-remove-course="${c.id}">Remove</button></div></div>`).join('') : `<div class="empty-state"><h3 data-i18n="cart_empty">${translations[getLanguage()].cart_empty}</h3><a class="btn btn-primary" href="courses.html">${translations[getLanguage()].cart_browse}</a></div>`;
    const subtotal = items.reduce((sum, c) => sum + c.price, 0);
    document.querySelectorAll('[data-subtotal], [data-total]').forEach(el => el.textContent = money(subtotal));
    const checkout = document.querySelector('[data-checkout-button]'); if (checkout) checkout.classList.toggle('hide', !items.length);
    const checkoutItems = document.querySelector('[data-checkout-items]');
    if (checkoutItems) checkoutItems.innerHTML = items.map(c => `<div class="summary-row"><span>${getLanguage() === 'ru' ? c.ru : c.title}</span><strong>${money(c.price)}</strong></div>`).join('');
  }

  function updateCourseLanguage() {
    const title = document.querySelector('[data-course-title]'); if (!title) return;
    const id = new URLSearchParams(location.search).get('id') || 'web-foundations';
    const course = courses.find(c => c.id === id) || courses[0];
    title.textContent = getLanguage() === 'ru' ? course.ru : course.title;
    document.querySelectorAll('[data-course-price]').forEach(el => el.textContent = money(course.price));
    document.querySelectorAll('[data-course-category]').forEach(el => el.textContent = course.category);
    updateCourseButton();
  }

  function updateCourseButton() {
    const button = document.querySelector('[data-detail-add]'); if (!button) return;
    const id = new URLSearchParams(location.search).get('id') || 'web-foundations';
    button.dataset.course = id;
    const chosen = cart().includes(id);
    button.textContent = chosen ? translations[getLanguage()].selected : translations[getLanguage()].add_cart;
    button.classList.toggle('btn-primary', !chosen); button.classList.toggle('btn-ghost', chosen);
  }

  let toastTimer;
  function toast(message) {
    const el = document.querySelector('.toast') || document.body.appendChild(Object.assign(document.createElement('div'), { className: 'toast' }));
    el.innerHTML = `✓ <span>${message}</span>`; el.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
  }

  function updateNotificationCount() {
    const count = document.querySelectorAll('.notice-item.unread').length;
    document.querySelectorAll('[data-notification-count]').forEach(el => { el.textContent = count; el.classList.toggle('hide', count === 0); });
  }

  function launchConfetti(amount = 90) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const colors = ['#2457e6','#ffb547','#27ae83','#e94e77','#824fd8','#5bd4f5'];
    for (let i = 0; i < amount; i++) {
      const piece = document.createElement('i');
      piece.className = `confetti-piece ${i % 5 === 0 ? 'round' : i % 4 === 0 ? 'ribbon' : ''}`;
      piece.style.left = `${Math.random() * 100}vw`;
      piece.style.setProperty('--confetti', colors[i % colors.length]);
      piece.style.setProperty('--duration', `${3.5 + Math.random() * 3}s`);
      piece.style.setProperty('--delay', `${Math.random() * 1.2}s`);
      piece.style.setProperty('--drift', `${-120 + Math.random() * 240}px`);
      document.body.appendChild(piece);
      setTimeout(() => piece.remove(), 7800);
    }
  }

  function setCatalogueFilters(open) {
    const filters = document.querySelector('#catalogue-filters');
    const toggle = document.querySelector('[data-filter-toggle]');
    if (!filters || !toggle) return;
    filters.classList.toggle('open', open);
    document.body.classList.toggle('catalogue-filter-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    if (open) requestAnimationFrame(() => filters.querySelector('[data-filter-close]')?.focus({ preventScroll: true }));
    else toggle.focus({ preventScroll: true });
  }

  function activateAuthPanel(target) {
    if (!document.querySelector(`[data-auth-panel="${target}"]`)) return false;
    document.querySelectorAll('[data-auth-tab]').forEach(tab => tab.classList.toggle('active', tab.dataset.authTab === target));
    document.querySelectorAll('[data-auth-panel]').forEach(panel => panel.classList.toggle('hide', panel.dataset.authPanel !== target));
    const heading = document.querySelector('.auth-form h2');
    if (heading) heading.textContent = translations[getLanguage()][target === 'register' ? 'register_title' : 'login_title'];
    return true;
  }

  function setupEvents() {
    document.addEventListener('click', event => {
      const lang = event.target.closest('[data-lang]'); if (lang) applyLanguage(lang.dataset.lang);
      const add = event.target.closest('[data-course]'); if (add) addToCart(add.dataset.course);
      const remove = event.target.closest('[data-remove-course]'); if (remove) removeFromCart(remove.dataset.removeCourse);
      const filter = event.target.closest('[data-remove-filter]'); if (filter) { const [name, value] = filter.dataset.removeFilter.split('|'); const input = document.querySelector(`input[name="${name}"][value="${value}"]`); if (input) input.checked = false; renderCatalogue(); }
      if (event.target.closest('[data-reset-price]')) { document.querySelector('#priceRange').value = 1000; document.querySelector('[data-price-value]').textContent = money(1000); renderCatalogue(); }
      if (event.target.closest('[data-clear-filters]')) { document.querySelectorAll('.filters input').forEach(i => i.checked = false); const range = document.querySelector('#priceRange'); if (range) range.value = 1000; const value = document.querySelector('[data-price-value]'); if (value) value.textContent = money(1000); renderCatalogue(); }
      const menu = event.target.closest('[data-menu-toggle]'); if (menu) { const links = document.querySelector('.nav-links'); const open = links?.classList.toggle('open') || false; menu.setAttribute('aria-expanded', String(open)); }
      if (event.target.closest('[data-filter-toggle]')) setCatalogueFilters(true);
      if (event.target.closest('[data-filter-close]')) setCatalogueFilters(false);
      if (event.target.closest('[data-preview-open]')) document.querySelector('.modal-backdrop')?.classList.add('open');
      if (event.target.closest('[data-preview-close]')) event.target.closest('.modal-backdrop')?.classList.remove('open');
      if (event.target.classList.contains('modal-backdrop')) event.target.classList.remove('open');
      if (event.target.closest('[data-testimonial-open]')) document.querySelector('.testimonial-modal')?.classList.add('open');
      if (event.target.closest('[data-testimonial-close]')) document.querySelector('.testimonial-modal')?.classList.remove('open');
      if (event.target.closest('[data-rating-open]')) document.querySelector('.rating-modal')?.classList.add('open');
      if (event.target.closest('[data-rating-close]')) document.querySelector('.rating-modal')?.classList.remove('open');
      const star = event.target.closest('[data-star]'); if (star) { const value = Number(star.dataset.star); star.closest('.star-picker').querySelectorAll('[data-star]').forEach(item => item.classList.toggle('active', Number(item.dataset.star) <= value)); }
      const tab = event.target.closest('[data-tab-target]'); if (tab) { document.querySelectorAll('[data-tab-target]').forEach(t => t.classList.remove('active')); tab.classList.add('active'); document.querySelectorAll('[data-tab-panel]').forEach(p => p.classList.toggle('hide', p.dataset.tabPanel !== tab.dataset.tabTarget)); }
      const authTab = event.target.closest('[data-auth-tab]'); if (authTab) activateAuthPanel(authTab.dataset.authTab);
      const printButton = event.target.closest('[data-print]'); if (printButton) window.print();
      const copyButton = event.target.closest('[data-copy-text]'); if (copyButton) {
        const value = copyButton.dataset.copyText;
        if (navigator.clipboard?.writeText) navigator.clipboard.writeText(value).then(() => toast('Copied to clipboard')).catch(() => toast(value));
        else toast(value);
      }
      const messageButton = event.target.closest('[data-toast]'); if (messageButton) toast(messageButton.dataset.toast);
      const readOne = event.target.closest('[data-read-one]'); if (readOne) { readOne.closest('.notice-item')?.classList.remove('unread'); updateNotificationCount(); }
      const deleteOne = event.target.closest('[data-delete-one]'); if (deleteOne) { deleteOne.closest('.notice-item')?.remove(); updateNotificationCount(); toast('Notification removed'); }
      if (event.target.closest('[data-mark-all-read]')) { document.querySelectorAll('.notice-item').forEach(item => item.classList.remove('unread')); updateNotificationCount(); toast('All notifications marked as read'); }
      if (event.target.closest('[data-bulk-read]')) { document.querySelectorAll('.notice-check:checked').forEach(box => { box.closest('.notice-item')?.classList.remove('unread'); box.checked = false; }); updateNotificationCount(); toast('Selected notifications marked as read'); }
      if (event.target.closest('[data-bulk-delete]')) { document.querySelectorAll('.notice-check:checked').forEach(box => box.closest('.notice-item')?.remove()); updateNotificationCount(); toast('Selected notifications removed'); }
      if (event.target.closest('[data-confetti-again]')) launchConfetti(70);
      if (event.target.closest('[data-sign-out]')) localStorage.removeItem('ec-authenticated');
      const lesson = event.target.closest('[data-lesson-select]'); if (lesson && !lesson.disabled) { document.querySelectorAll('[data-lesson-select]').forEach(item => { item.classList.toggle('active', item === lesson); item.toggleAttribute('aria-current', item === lesson); }); const title = document.querySelector('[data-current-lesson-title]'); const kicker = document.querySelector('[data-current-lesson-kicker]'); const image = document.querySelector('[data-lesson-image]'); if (title) title.textContent = lesson.dataset.lessonTitle; if (kicker) kicker.textContent = lesson.dataset.lessonKicker; if (image && lesson.dataset.lessonImage) image.src = lesson.dataset.lessonImage; if (matchMedia('(max-width: 800px)').matches) document.querySelector('.lesson-player-card')?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); }
      const clearChatFile = event.target.closest('[data-chat-file-clear]'); if (clearChatFile) { const form = clearChatFile.closest('[data-chat-form]'); const input = form?.querySelector('[data-chat-file]'); if (input) input.value = ''; form?.querySelector('[data-chat-file-preview]')?.classList.add('hide'); }
    });
    document.querySelectorAll('.filters input').forEach(input => input.addEventListener('change', renderCatalogue));
    const search = document.querySelector('#courseSearch'); if (search) search.addEventListener('input', renderCatalogue);
    const range = document.querySelector('#priceRange'); if (range) range.addEventListener('input', () => { document.querySelector('[data-price-value]').textContent = money(range.value); renderCatalogue(); });
    const sort = document.querySelector('[data-course-sort]'); if (sort) sort.addEventListener('change', renderCatalogue);
    const catalogueSearch = document.querySelector('[data-catalogue-search]'); if (catalogueSearch) catalogueSearch.addEventListener('submit', event => { event.preventDefault(); renderCatalogue(); document.querySelector('[data-course-grid]')?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); });
    document.addEventListener('keydown', event => { if (event.key === 'Escape' && document.body.classList.contains('catalogue-filter-open')) setCatalogueFilters(false); });
    const chatFile = document.querySelector('[data-chat-file]'); if (chatFile) chatFile.addEventListener('change', () => { const preview = document.querySelector('[data-chat-file-preview]'); const name = document.querySelector('[data-chat-file-name]'); if (chatFile.files?.[0] && preview && name) { name.textContent = `Attached: ${chatFile.files[0].name}`; preview.classList.remove('hide'); } });
    const chatForm = document.querySelector('[data-chat-form]'); if (chatForm) chatForm.addEventListener('submit', event => { event.preventDefault(); const input = chatForm.querySelector('[data-chat-message]'); const thread = document.querySelector('[data-chat-thread]'); const message = input?.value.trim(); if (!message || !thread) return; const article = document.createElement('article'); article.className = 'chat-message student-message'; const avatar = document.createElement('span'); avatar.className = 'chat-avatar'; avatar.innerHTML = '<img src="assets/images/student-avatar.svg" alt="Jude Apana">'; const content = document.createElement('div'); const meta = document.createElement('div'); meta.className = 'message-meta'; const author = document.createElement('strong'); author.textContent = 'You'; const time = document.createElement('time'); time.textContent = new Intl.DateTimeFormat([], { hour:'2-digit', minute:'2-digit' }).format(new Date()); meta.append(author, time); const bubble = document.createElement('div'); bubble.className = 'message-bubble'; const paragraph = document.createElement('p'); paragraph.textContent = message; bubble.appendChild(paragraph); const file = chatForm.querySelector('[data-chat-file]')?.files?.[0]; if (file) { const attachment = document.createElement('span'); attachment.className = 'message-attachment'; const icon = document.createElement('span'); icon.textContent = '▤'; const info = document.createElement('span'); const strong = document.createElement('strong'); strong.textContent = file.name; const small = document.createElement('small'); small.textContent = `${Math.max(1, Math.round(file.size / 1024))} KB attachment`; info.append(strong, small); attachment.append(icon, info); bubble.appendChild(attachment); } content.append(meta, bubble); article.append(avatar, content); thread.appendChild(article); chatForm.reset(); chatForm.querySelector('[data-chat-file-preview]')?.classList.add('hide'); thread.scrollTo({ top:thread.scrollHeight, behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); toast('Reply sent to Learner Support'); });
    const chatThread = document.querySelector('[data-chat-thread]'); if (chatThread) chatThread.scrollTop = chatThread.scrollHeight;
    document.querySelectorAll('form[data-demo-form]').forEach(form => form.addEventListener('submit', event => { event.preventDefault(); if (form.matches('[data-auth-panel]') || form.hasAttribute('data-authenticate')) { localStorage.setItem('ec-authenticated', 'true'); setupAccountNavigation(); } toast(form.dataset.success || 'Saved successfully'); form.closest('.rating-modal')?.classList.remove('open'); }));
    const pwd = document.querySelector('[data-password]'); if (pwd) pwd.addEventListener('input', () => { const score = Math.min(100, pwd.value.length * 8 + (/[0-9]/.test(pwd.value) ? 20 : 0) + (/[A-Z]/.test(pwd.value) ? 12 : 0)); const bar = document.querySelector('.password-meter span'); if (bar) { bar.style.width = `${score}%`; bar.style.background = score > 75 ? 'var(--mint)' : score > 45 ? 'var(--accent)' : 'var(--danger)'; } });
    const selectAll = document.querySelector('[data-select-all]'); if (selectAll) selectAll.addEventListener('change', () => document.querySelectorAll('.notice-check').forEach(box => box.checked = selectAll.checked));
    const otpInputs = [...document.querySelectorAll('.otp-row input')];
    otpInputs.forEach((input, index) => input.addEventListener('input', () => { input.value = input.value.replace(/\D/g, '').slice(-1); if (input.value && otpInputs[index + 1]) otpInputs[index + 1].focus(); }));
    updateNotificationCount();

    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.addEventListener('pointermove', event => {
        const card = event.target.closest('.course-card');
        if (!card) return;
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
        card.style.setProperty('--my', `${event.clientY - rect.top}px`);
        card.style.setProperty('--rx', `${((event.clientY - rect.top) / rect.height - .5) * -3}deg`);
        card.style.setProperty('--ry', `${((event.clientX - rect.left) / rect.width - .5) * 3}deg`);
      });
      document.addEventListener('pointerout', event => {
        const card = event.target.closest('.course-card');
        if (card && !card.contains(event.relatedTarget)) { card.style.setProperty('--rx', '0deg'); card.style.setProperty('--ry', '0deg'); }
      });
    }
  }

  function setupMotion() {
    document.body.classList.add('is-ready');
    const progress = document.createElement('div');
    progress.className = 'scroll-progress';
    document.body.appendChild(progress);
    addEventListener('scroll', () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      progress.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    }, { passive: true });

    const revealTargets = document.querySelectorAll('.section-head, .category-card, .course-card, .feature-card, .content-card, .panel, .settings-card, .metric-card, .stat-strip, .cta-panel, .portal-course, .ticket-card, .faq-item, .result-card, .legal-content section, .trust-band, .review-card, .instructor-card, .video-feature, .video-mini');
    revealTargets.forEach((el, index) => { el.classList.add('reveal'); el.style.setProperty('--delay', `${Math.min(index % 4, 3) * 70}ms`); });
    if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const observer = new IntersectionObserver(entries => entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('revealed'); observer.unobserve(entry.target); }
      }), { threshold: .12, rootMargin: '0px 0px -30px' });
      revealTargets.forEach(el => observer.observe(el));
    } else revealTargets.forEach(el => el.classList.add('revealed'));

    const heroVisual = document.querySelector('.hero-visual');
    if (heroVisual && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      heroVisual.addEventListener('pointermove', event => {
        const rect = heroVisual.getBoundingClientRect();
        heroVisual.style.setProperty('--px', `${((event.clientX - rect.left) / rect.width - .5) * 10}px`);
        heroVisual.style.setProperty('--py', `${((event.clientY - rect.top) / rect.height - .5) * 10}px`);
      });
      heroVisual.addEventListener('pointerleave', () => { heroVisual.style.setProperty('--px', '0px'); heroVisual.style.setProperty('--py', '0px'); });
    }
    if (document.body.hasAttribute('data-confetti')) launchConfetti();
    if (new URLSearchParams(location.search).get('print') === '1') setTimeout(() => window.print(), 500);
  }

  function setupStudentCourseDetail() {
    const root = document.querySelector('[data-student-course-detail]');
    if (!root) return;
    const presets = {
      'web-foundations': {
        title:'Web Design Foundations', category:'Programming · Online', progress:68, completed:'19 of 28 lessons', image:'assets/images/course-programming.webp', live:'Wednesday, 16:00 GMT', instructor:'Amina Mensah', initials:'AM', description:'Build responsive, accessible websites through guided lessons and practical projects.', role:'Front-end developer and computing educator', bio:'Amina has eight years of experience building digital products and helping young creators learn through practical projects.', expertise:['HTML & CSS','Responsive design','UX foundations'], goals:['Build pages with semantic HTML','Create responsive layouts with CSS','Use accessible forms and navigation','Publish a polished portfolio project'], assignment:'Responsive portfolio checkpoint', assignmentDescription:'Adapt your project for mobile, tablet and desktop, then submit the live link.', resources:['Semantic HTML quick guide','Portfolio starter files'],
        modules:[
          { title:'1. How the web works', meta:'4/4 complete', description:'Browsers, websites and your first page.', lessons:[['Welcome to the course','06:12','done'],['How browsers read HTML','09:45','done'],['Your first web page','11:08','done']] },
          { title:'2. Meaningful HTML', meta:'5/5 complete', description:'Structure content with clear, semantic elements.', lessons:[['Headings and page structure','10:14','done'],['Links, images and lists','13:02','done'],['Accessible forms','14:20','done']] },
          { title:'3. Styling with CSS', meta:'6/6 complete', description:'Colour, type, spacing and the box model.', lessons:[['CSS selectors','11:32','done'],['The box model','12:18','done'],['Typography and colour','09:54','done']] },
          { title:'4. Responsive layouts', meta:'4/7 complete', description:'Build layouts that adapt to every screen.', lessons:[['Why responsive design matters','08:40','done'],['Flexbox foundations','15:06','done'],['Flexible layouts with CSS Grid','12:34','current'],['Mobile navigation patterns','10:25','next']] },
          { title:'5. Portfolio project', meta:'0/6', description:'Plan, build, test and publish your final project.', lessons:[['Plan your portfolio','09:12','locked'],['Project build workshop','24:30','locked']] }
        ]
      },
      'english-confidence': {
        title:'English with Confidence', category:'English · Online', progress:32, completed:'8 of 25 lessons', image:'assets/images/course-english.webp', live:'Tuesday, 17:30 GMT', instructor:'Elena Novikova', initials:'EN', description:'Speak naturally, grow your vocabulary and practise real conversations with a supportive teacher.', role:'CELTA-certified English instructor', bio:'Elena is a bilingual teacher with ten years of experience helping learners speak naturally and confidently.', expertise:['Conversation','Grammar','Pronunciation'], goals:['Speak confidently in everyday situations','Describe experiences with natural vocabulary','Improve pronunciation and listening','Deliver a short personal presentation'], assignment:'My memorable experience', assignmentDescription:'Record a two-minute story using the vocabulary and past-tense patterns from this module.', resources:['Conversation phrasebook','Speaking practice cards'],
        modules:[
          { title:'1. Speaking without fear', meta:'5/5 complete', description:'Build confidence through short, useful conversations.', lessons:[['Welcome and introductions','07:10','done'],['Keeping a conversation going','10:05','done'],['Asking natural questions','09:18','done']] },
          { title:'2. Sharing experiences', meta:'3/6 complete', description:'Tell clear stories about things you have done.', lessons:[['Past tense refresh','12:06','done'],['Sequencing a story','11:42','done'],['Describing experiences naturally','13:20','current'],['Reacting with interest','08:55','next']] },
          { title:'3. Everyday fluency', meta:'0/6', description:'Practise useful language for school, travel and hobbies.', lessons:[['Making plans','10:30','locked'],['Giving opinions politely','12:15','locked']] },
          { title:'4. Confident presentation', meta:'0/8', description:'Prepare and deliver a clear short presentation.', lessons:[['Choose your topic','07:45','locked'],['Presentation workshop','22:00','locked']] }
        ]
      }
    };
    const requested = new URLSearchParams(location.search).get('course');
    const course = presets[requested] || presets['web-foundations'];
    const setText = (selector, value) => document.querySelectorAll(selector).forEach(el => { el.textContent = value; });
    setText('[data-enrolled-title]', course.title);
    setText('[data-enrolled-category]', course.category);
    setText('[data-enrolled-progress]', `${course.progress}%`);
    setText('[data-enrolled-completed]', course.completed);
    setText('[data-course-live]', course.live);
    setText('[data-course-instructor]', course.instructor);
    setText('[data-course-description]', course.description);
    setText('[data-assignment-title]', course.assignment);
    setText('[data-assignment-description]', course.assignmentDescription);
    setText('[data-resource-one]', course.resources[0]);
    setText('[data-resource-two]', course.resources[1]);
    setText('[data-instructor-role]', course.role);
    setText('[data-instructor-bio]', course.bio);
    setText('[data-instructor-avatar]', course.initials);
    document.querySelectorAll('.announcement-head .support-avatar').forEach(el => { el.textContent = course.initials; });
    document.querySelectorAll('[data-enrolled-progress-bar]').forEach(el => { el.style.width = `${course.progress}%`; });
    document.querySelectorAll('[data-enrolled-image],[data-lesson-image]').forEach(image => { image.src = course.image; image.alt = `${course.title} course lesson`; });
    const goals = document.querySelector('[data-learning-goals]');
    if (goals) goals.innerHTML = course.goals.map(goal => `<div class="learn-item">${escapeHTML(goal)}</div>`).join('');
    const expertise = document.querySelector('[data-instructor-expertise]');
    if (expertise) expertise.innerHTML = course.expertise.map(item => `<span>${escapeHTML(item)}</span>`).join('');
    const outline = document.querySelector('[data-course-outline]');
    if (outline) outline.innerHTML = course.modules.map((module, moduleIndex) => `<section><div class="outline-module-head"><strong>${escapeHTML(module.title)}</strong><span>${escapeHTML(module.meta)}</span></div>${module.lessons.map((lesson, lessonIndex) => { const [title,duration,state] = lesson; const kicker = `Module ${moduleIndex + 1} · Lesson ${lessonIndex + 1}`; const locked = state === 'locked'; return `<button class="student-lesson ${state === 'current' ? 'active' : ''} ${locked ? 'locked' : ''}" type="button" data-lesson-select data-lesson-title="${escapeHTML(title)}" data-lesson-kicker="${escapeHTML(kicker)}" data-lesson-image="${course.image}" ${state === 'current' ? 'aria-current="true"' : ''} ${locked ? 'disabled' : ''}><span>${state === 'done' ? '✓' : state === 'current' ? '▶' : locked ? '🔒' : '○'}</span><span><strong>${escapeHTML(title)}</strong><small>${escapeHTML(kicker)}</small></span><small>${escapeHTML(duration)}</small></button>`; }).join('')}</section>`).join('');
    const curriculum = document.querySelector('[data-curriculum-summary]');
    if (curriculum) curriculum.innerHTML = course.modules.map(module => `<article class="curriculum-module"><div><strong>${escapeHTML(module.title)}</strong><span class="muted small">${escapeHTML(module.meta)}</span></div><p class="muted">${escapeHTML(module.description)}</p></article>`).join('');
    const current = course.modules.flatMap((module, moduleIndex) => module.lessons.map((lesson, lessonIndex) => ({ lesson, moduleIndex, lessonIndex }))).find(item => item.lesson[2] === 'current');
    if (current) { setText('[data-current-lesson-title]', current.lesson[0]); setText('[data-current-lesson-kicker]', `Module ${current.moduleIndex + 1} · Lesson ${current.lessonIndex + 1}`); }
    document.title = `${course.title} — English Campus`;
  }

  function setupAccountNavigation() {
    const nav = document.querySelector('.site-header .nav');
    if (!nav) return;
    const isPortalPage = Boolean(document.querySelector('.dashboard-shell'));
    if (isPortalPage) localStorage.setItem('ec-authenticated', 'true');
    const signedIn = isPortalPage || localStorage.getItem('ec-authenticated') === 'true';
    document.querySelectorAll('.dash-nav a[href="index.html"]').forEach(link => { link.dataset.signOut = ''; });
    let navLinks = nav.querySelector('.nav-links');
    let actions = nav.querySelector('.nav-actions');
    if (!actions) {
      actions = nav.lastElementChild;
      if (actions?.tagName === 'DIV') actions.classList.add('nav-actions');
    }
    if (!navLinks) {
      navLinks = document.createElement('div');
      navLinks.className = 'nav-links account-only-nav';
      nav.insertBefore(navLinks, actions || null);
    }
    navLinks.id ||= 'mobile-primary-navigation';
    navLinks.querySelector('[data-mobile-account]')?.remove();

    const account = document.createElement('div');
    account.className = 'mobile-account-menu';
    account.dataset.mobileAccount = '';
    if (signedIn) {
      account.innerHTML = `<a class="mobile-user-card" href="profile.html"><span class="mobile-user-avatar"><img src="assets/images/student-avatar.svg" alt=""></span><span><strong>Jude Apana</strong><small>View student profile</small></span><span aria-hidden="true">›</span></a><div class="mobile-account-links"><a href="dashboard.html">⌂ Dashboard</a><a href="profile.html">◎ Profile</a><a href="notifications.html">● Notifications</a><a href="index.html" data-sign-out>← Sign out</a></div>`;
    } else {
      account.innerHTML = `<span class="mobile-account-label">Student account</span><div class="mobile-auth-actions"><a class="btn btn-ghost" href="auth.html#login">Log in</a><a class="btn btn-primary" href="auth.html#register">Register</a></div>`;
    }
    navLinks.appendChild(account);

    let menu = nav.querySelector('[data-menu-toggle]');
    if (!menu) {
      menu = document.createElement('button');
      menu.type = 'button';
      menu.className = 'icon-btn menu-btn';
      menu.dataset.menuToggle = '';
      menu.textContent = '☰';
      (actions || nav).appendChild(menu);
    }
    menu.setAttribute('aria-label', 'Open menu');
    menu.setAttribute('aria-controls', navLinks.id);
    menu.setAttribute('aria-expanded', 'false');

    actions?.querySelectorAll('a[href^="auth.html"]').forEach(link => link.classList.toggle('hide', signedIn));
    let avatar = actions?.querySelector('.profile-avatar');
    if (signedIn && actions) {
      if (!avatar) {
        avatar = document.createElement('a');
        avatar.href = 'profile.html';
        avatar.className = 'profile-avatar header-profile-avatar';
        avatar.dataset.generatedAvatar = '';
        actions.insertBefore(avatar, menu);
      }
      avatar.classList.add('header-profile-avatar');
      avatar.setAttribute('aria-label', 'Open Jude Apana profile');
      avatar.innerHTML = '<img src="assets/images/student-avatar.svg" alt="Jude Apana">';
    } else if (avatar?.hasAttribute('data-generated-avatar')) avatar.remove();

    navLinks.addEventListener('click', event => {
      if (!event.target.closest('a')) return;
      navLinks.classList.remove('open');
      menu.setAttribute('aria-expanded', 'false');
    }, { once:false });
  }

  function setupLanguageControls() {
    const createToggle = () => {
      const toggle = document.createElement('div');
      toggle.className = 'lang-toggle';
      toggle.setAttribute('role', 'group');
      toggle.setAttribute('aria-label', 'Switch language');
      toggle.innerHTML = '<button type="button" data-lang="en">EN</button><button type="button" data-lang="ru">RU</button>';
      return toggle;
    };
    const nav = document.querySelector('.site-header .nav');
    if (nav) {
      let actions = nav.querySelector('.nav-actions');
      if (!actions) {
        actions = nav.lastElementChild;
        if (actions?.tagName === 'DIV') actions.classList.add('nav-actions');
      }
      if (actions && !actions.querySelector('.lang-toggle')) actions.prepend(createToggle());
    }
    document.querySelectorAll('.document-toolbar-actions').forEach(actions => {
      if (!actions.querySelector('.lang-toggle')) actions.prepend(createToggle());
    });
    const language = getLanguage();
    document.querySelectorAll('.lang-toggle').forEach(toggle => {
      toggle.setAttribute('role', 'group');
      toggle.setAttribute('aria-label', 'Switch language');
    });
    document.querySelectorAll('[data-lang]').forEach(button => { const active = button.dataset.lang === language; button.classList.toggle('active', active); button.setAttribute('aria-pressed', String(active)); });
  }

  function setupMobilePortalNav() {
    const shell = document.querySelector('.dashboard-shell');
    if (!shell || document.querySelector('.mobile-portal-nav')) return;
    document.body.classList.add('has-mobile-portal-nav');
    const file = location.pathname.split('/').pop() || 'dashboard.html';
    const activeFile = file === 'student-course-detail.html' ? 'student-courses.html' : file;
    const nav = document.createElement('nav');
    nav.className = 'mobile-portal-nav';
    nav.setAttribute('aria-label', 'Student navigation');
    const items = [
      ['dashboard.html', '⌂', 'Home'],
      ['student-courses.html', '▶', 'Courses'],
      ['certificates.html', '◇', 'Awards'],
      ['notifications.html', '●', 'Alerts']
    ];
    const isMorePage = !items.some(([href]) => href === activeFile);
    nav.innerHTML = items.map(([href, icon, label]) => `<a href="${href}" class="${activeFile === href ? 'active' : ''}"${activeFile === href ? ' aria-current="page"' : ''}><span>${icon}</span><small>${label}</small></a>`).join('') + `<button type="button" data-mobile-more class="${isMorePage ? 'active' : ''}" aria-expanded="false" aria-controls="student-menu"><span>☰</span><small>More</small></button>`;
    document.body.appendChild(nav);
    const overlay = document.createElement('button');
    overlay.className = 'mobile-drawer-overlay';
    overlay.setAttribute('aria-label', 'Close student menu');
    document.body.appendChild(overlay);
    const side = document.querySelector('.dash-side');
    const more = nav.querySelector('[data-mobile-more]');
    if (side) side.id = 'student-menu';
    const close = () => { side?.classList.remove('mobile-open'); overlay.classList.remove('open'); document.body.classList.remove('drawer-open'); more?.setAttribute('aria-expanded', 'false'); more?.focus({ preventScroll: true }); };
    more?.addEventListener('click', () => { side?.classList.add('mobile-open'); overlay.classList.add('open'); document.body.classList.add('drawer-open'); more.setAttribute('aria-expanded', 'true'); side?.querySelector('a')?.focus({ preventScroll: true }); });
    overlay.addEventListener('click', close);
    side?.querySelectorAll('a').forEach(link => link.addEventListener('click', close));
    document.addEventListener('keydown', event => { if (event.key === 'Escape' && side?.classList.contains('mobile-open')) close(); });
  }

  function applyHashTab() {
    const target = location.hash.replace('#', '');
    if (target && activateAuthPanel(target)) return;
    if (!target || !document.querySelector(`[data-tab-panel="${target}"]`)) return;
    document.querySelectorAll('[data-tab-target]').forEach(tab => tab.classList.toggle('active', tab.dataset.tabTarget === target));
    document.querySelectorAll('[data-tab-panel]').forEach(panel => panel.classList.toggle('hide', panel.dataset.tabPanel !== target));
  }

  function applyUrlFilters() {
    const params = new URLSearchParams(location.search);
    ['category', 'mode', 'age', 'level'].forEach(name => {
      const value = params.get(name);
      if (!value) return;
      const input = [...document.querySelectorAll(`.filters input[name="${name}"]`)].find(item => item.value === value);
      if (input) input.checked = true;
    });
    const query = params.get('q');
    const search = document.querySelector('#courseSearch');
    if (query && search) search.value = query;
  }

  function init() { setupEvents(); applyUrlFilters(); renderFeatured(); renderCatalogue(); renderCart(); updateCartCount(); applyLanguage(getLanguage()); applyHashTab(); setupStudentCourseDetail(); setupLanguageControls(); setupAccountNavigation(); setupMobilePortalNav(); setupMotion(); }
  return { init, courses, addToCart, money };
})();

document.addEventListener('DOMContentLoaded', EC.init);
