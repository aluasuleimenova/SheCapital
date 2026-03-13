
  // CURSOR
  const cursor = document.getElementById('cursor');
  const follow = document.getElementById('cursor-follow');
  let mx = 0, my = 0, fx = 0, fy = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cursor.style.left = mx - 6 + 'px';
    cursor.style.top = my - 6 + 'px';
  });

  function animateCursor() {
    fx += (mx - fx) * 0.12;
    fy += (my - fy) * 0.12;
    follow.style.left = fx - 18 + 'px';
    follow.style.top = fy - 18 + 'px';
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // NAV scroll
  window.addEventListener('scroll', () => {
    const nav = document.getElementById('nav');
    if (window.scrollY > 50) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  });

  // REVEAL on scroll
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); }
    });
  }, { threshold: 0.1 });
  reveals.forEach(r => observer.observe(r));

  // MODULE selector
  const moduleData = [
    {
      icon: '📊',
      title: 'Финансовая грамотность с нуля',
      desc: 'Разберём всё с самого начала — без страха и сложных слов. Ты поймёшь, куда уходят деньги и как взять контроль в свои руки уже сегодня.',
      lessons: ['Что такое личный бюджет и зачем он нужен', 'Как отследить расходы за 7 дней', 'Правило 50/30/20 — просто и эффективно', 'Как избавиться от кредитов и долгов', 'Финансовые цели: как ставить и достигать']
    },
    {
      icon: '🏦',
      title: 'Подушка безопасности и сбережения',
      desc: 'Научимся копить даже при небольшом доходе. Реальные стратегии, которые работают для мам, домохозяек и тех, кто только начинает.',
      lessons: ['Зачем нужна финансовая подушка', 'Сколько откладывать — формула для разных доходов', 'Где хранить накопления безопасно', 'Автоматизация сбережений: копить не думая', 'Как быстро накопить 3 зарплаты']
    },
    {
      icon: '💻',
      title: 'Онлайн-доход и фриланс',
      desc: 'Найди своё направление и начни зарабатывать онлайн. Мы разберём 20+ способов дохода без опыта и с минимальными вложениями.',
      lessons: ['Тест: в чём твоя сильная сторона?', 'Топ-10 профессий для мам и начинающих', 'Как найти первого клиента за 2 недели', 'Портфолио без опыта — реально', 'Установи правильную цену на свои услуги']
    },
    {
      icon: '🚀',
      title: 'Свой бизнес от идеи до продаж',
      desc: 'Пошаговый план запуска без больших вложений. От идеи до первой продажи — с конкретными задачами и шаблонами документов.',
      lessons: ['Проверка идеи без больших вложений', 'Анализ конкурентов за 2 часа', 'Первые продажи в соцсетях', 'Юридические основы для начинающих', 'Как масштабировать и не выгореть']
    },
    {
      icon: '📈',
      title: 'Инвестиции для начинающих',
      desc: 'Объясним на простых примерах, как заставить деньги работать на тебя. Без риска, без сложных инструментов — начни с малого.',
      lessons: ['Что такое инвестиции и зачем они нужны', 'Риск и доходность — как найти баланс', 'Банковские вклады: плюсы и минусы', 'Первые шаги в фондовый рынок', 'Пассивный доход: реальные примеры']
    }
  ];

  function selectModule(el, idx) {
    document.querySelectorAll('.module-item').forEach(m => m.classList.remove('active'));
    el.classList.add('active');
    const d = moduleData[idx];
    document.getElementById('mvIcon').textContent = d.icon;
    document.getElementById('mvTitle').textContent = d.title;
    document.getElementById('mvDesc').textContent = d.desc;
    const lessons = document.getElementById('mvLessons');
    lessons.innerHTML = d.lessons.map(l => `<div class="lesson-item">${l}</div>`).join('');
  }

  // MODAL
  function openModal() {
    document.getElementById('modal').classList.add('open');
    document.body.style.overflow = 'hidden';
    return false;
  }
  function closeModalDirect() {
    document.getElementById('modal').classList.remove('open');
    document.body.style.overflow = '';
  }
  function closeModal(e) {
    if (e.target === document.getElementById('modal')) closeModalDirect();
  }
  function submitForm() {
    const btn = document.querySelector('.form-submit');
    btn.textContent = '✓ Добро пожаловать в сообщество!';
    btn.style.background = 'var(--sage)';
    setTimeout(() => { closeModalDirect(); btn.textContent = 'Получить доступ бесплатно →'; btn.style.background = ''; }, 2000);
  }

  // HAMBURGER (simple)
  function toggleMenu() {
    const links = document.querySelector('.nav-links');
    if (links.style.display === 'flex') { links.style.display = 'none'; }
    else {
      links.style.cssText = 'display:flex; flex-direction:column; position:fixed; top:70px; left:0; right:0; background:var(--cream); padding:24px 40px; gap:20px; box-shadow:0 20px 40px rgba(0,0,0,0.1); z-index:99;';
    }
  }

  // Smooth anchor scroll
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const href = a.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
  });