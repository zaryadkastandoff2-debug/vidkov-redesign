(() => {
  const header = document.querySelector('[data-header]');
  const menuToggle = document.querySelector('[data-menu-toggle]');
  const menu = document.querySelector('[data-menu]');

  const closeMenu = () => {
    if (!menu || !menuToggle) return;
    menu.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
  };

  if (menuToggle && menu) {
    menuToggle.addEventListener('click', () => {
      const willOpen = !menu.classList.contains('is-open');
      menu.classList.toggle('is-open', willOpen);
      menuToggle.setAttribute('aria-expanded', String(willOpen));
      document.body.classList.toggle('menu-open', willOpen);
    });

    menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
    window.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
    });
  }

  if (header) {
    const updateHeader = () => header.classList.toggle('is-sticky', window.scrollY > 36);
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
  }

  document.querySelectorAll('[data-year]').forEach((node) => { node.textContent = new Date().getFullYear(); });

  const listingData = {
    airpods: {
      title: 'AirPods Pro 2',
      messages: [
        ['buyer', 'Добрий день! Підкажіть, навушники ще є?'],
        ['process', 'VIDKOV ЗНАХОДИТЬ ВІДПОВІДЬ'],
        ['assistant', 'Вітаю! Так, AirPods Pro 2 в наявності. Комплект повний: кейс, кабель і коробка.'],
        ['buyer', 'А шумозаглушення працює?'],
        ['typing', '']
      ]
    },
    camera: {
      title: 'Fujifilm X-T30',
      messages: [
        ['buyer', 'Чи є в комплекті об’єктив?'],
        ['process', 'VIDKOV ЗНАХОДИТЬ ВІДПОВІДЬ'],
        ['assistant', 'Так, у комплекті Fujinon XC 15–45 мм, кришки та ремінець.'],
        ['buyer', 'Можна забрати сьогодні?'],
        ['typing', '']
      ]
    },
    chair: {
      title: 'Крісло Herman',
      messages: [
        ['buyer', 'Воно регулюється по висоті?'],
        ['process', 'VIDKOV ЗНАХОДИТЬ ВІДПОВІДЬ'],
        ['assistant', 'Так, висота сидіння й нахил спинки регулюються.'],
        ['buyer', 'Який стан механізму?'],
        ['typing', '']
      ]
    }
  };

  const boardTitle = document.querySelector('[data-board-title]');
  const conversation = document.querySelector('[data-board-conversation]');
  const renderMessages = (messages) => {
    if (!conversation) return;
    conversation.innerHTML = messages.map(([type, text]) => {
      if (type === 'process') return `<div class="ai-process"><i></i><span>${text}</span></div>`;
      if (type === 'typing') return '<div class="chat-bubble assistant typing-answer"><span></span><span></span><span></span></div>';
      return `<div class="chat-bubble ${type}">${text}</div>`;
    }).join('');
  };

  document.querySelectorAll('[data-listing]').forEach((item) => {
    item.addEventListener('click', () => {
      const itemData = listingData[item.dataset.listing];
      if (!itemData || !boardTitle) return;
      document.querySelectorAll('[data-listing]').forEach((node) => node.classList.remove('active'));
      item.classList.add('active');
      boardTitle.textContent = itemData.title;
      renderMessages(itemData.messages);
    });
  });

  const revealNodes = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: .05 });
    revealNodes.forEach((node) => revealObserver.observe(node));
  } else {
    revealNodes.forEach((node) => node.classList.add('is-visible'));
  }
})();
