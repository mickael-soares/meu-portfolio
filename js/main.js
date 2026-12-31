/**
 * PORTFÓLIO DE DESENVOLVIMENTO DE SOFTWARE - LOGICA INTERATIVA
 * Desenvolvedor: Mickael Dias Soares
 * Stack: Node.js, PostgreSQL, PWA, IA Facial, Cloudflare Workers, Bootstrap 5
 */

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initIntroSplash();
  initScrollProgress();
  initHeroParticles();
  init3DCarousel();
  initMonitorTabs();
  initProjectFilters();
  initSmoothScroll();
  initProjectGalleryModal();
  initMotionEngine();
});

/* ==========================================================================
   1. ALTERNADOR DE TEMA (DARK / LIGHT MODE)
   ========================================================================== */
function initThemeToggle() {
  const themeBtn = document.getElementById('themeToggleBtn');
  const themeIcon = themeBtn ? themeBtn.querySelector('i') : null;
  
  // Recupera preferência salva ou assume escuro por padrão
  const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  document.documentElement.setAttribute('data-bs-theme', savedTheme);
  updateThemeIcon(savedTheme, themeIcon);

  // Remove bloqueio de transição após primeiro frame para evitar FOUC
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      document.documentElement.classList.remove('no-theme-transition');
    });
  });

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      
      document.documentElement.setAttribute('data-theme', newTheme);
      document.documentElement.setAttribute('data-bs-theme', newTheme);
      localStorage.setItem('portfolio-theme', newTheme);
      updateThemeIcon(newTheme, themeIcon);
    });
  }
}

function updateThemeIcon(theme, iconElement) {
  if (!iconElement) return;
  if (theme === 'light') {
    iconElement.className = 'fa-solid fa-moon';
  } else {
    iconElement.className = 'fa-solid fa-sun';
  }
}

/* ==========================================================================
   2. FILTRO DE PROJETOS NO PORTFÓLIO
   ========================================================================== */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-item');

  function applyFilter(filterValue, immediate = false) {
    projectCards.forEach(card => {
      if (card._filterTimeout) {
        clearTimeout(card._filterTimeout);
      }

      const category = card.getAttribute('data-category') || '';
      const matches = filterValue === 'all' || category.split(' ').includes(filterValue);

      if (immediate) {
        card.style.display = matches ? '' : 'none';
        card.style.opacity = matches ? '1' : '0';
        card.style.transform = matches ? 'scale(1)' : 'scale(0.95)';
        return;
      }

      if (matches) {
        card.style.display = '';
        card._filterTimeout = setTimeout(() => {
          card.style.opacity = '1';
          card.style.transform = 'scale(1)';
          if (window.ScrollTrigger) window.ScrollTrigger.refresh();
        }, 50);
      } else {
        card.style.opacity = '0';
        card.style.transform = 'scale(0.95)';
        card._filterTimeout = setTimeout(() => {
          card.style.display = 'none';
          if (window.ScrollTrigger) window.ScrollTrigger.refresh();
        }, 300);
      }
    });
  }

  // Aplica filtro padrão ativo na carga inicial (sem flash)
  const initialActive = document.querySelector('.filter-btn.active');
  if (initialActive) {
    applyFilter(initialActive.getAttribute('data-filter'), true);
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      applyFilter(btn.getAttribute('data-filter'), false);
    });
  });
}

/* ==========================================================================
   3. NAVEGAÇÃO E SCROLL SUAVE
   ========================================================================== */
function initSmoothScroll() {
  const navLinks = Array.from(document.querySelectorAll('.nav-link-custom'));
  const navCollapse = document.getElementById('navbarNav');
  const navbar = document.querySelector('.navbar-custom');

  // Rastreia apenas seções presentes na navbar (evita perda de destaque em seções intermediárias)
  const navTargets = navLinks
    .map(link => {
      const href = link.getAttribute('href') || '';
      if (!href.startsWith('#') || href.length <= 1) return null;
      const el = document.getElementById(href.slice(1));
      return el ? { id: href.slice(1), el, link } : null;
    })
    .filter(Boolean);

  function setActiveNav(targetId) {
    navLinks.forEach(link => {
      const isMatch = link.getAttribute('href') === `#${targetId}`;
      link.classList.toggle('active', isMatch);
    });
  }

  // Fechar menu mobile ao clicar em um link e destacar imediatamente
  if (navCollapse && typeof bootstrap !== 'undefined') {
    const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navCollapse, { toggle: false });
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        const href = link.getAttribute('href') || '';
        if (href.startsWith('#') && href.length > 1) {
          setActiveNav(href.slice(1));
        }
        if (navCollapse.classList.contains('show')) {
          bsCollapse.hide();
        }
      });
    });
  }

  let ticking = false;
  function updateActiveSection() {
    ticking = false;
    const scrollPos = window.scrollY;
    const windowHeight = window.innerHeight;
    const fullHeight = document.documentElement.scrollHeight;
    const navOffset = (navbar ? navbar.offsetHeight : 72) + 48;

    let current = navTargets.length > 0 ? navTargets[0].id : '';

    if (scrollPos + windowHeight >= fullHeight - 60) {
      current = 'contato';
    } else {
      for (const item of navTargets) {
        const rect = item.el.getBoundingClientRect();
        if (rect.top <= navOffset) {
          current = item.id;
        }
      }
    }

    if (current) {
      setActiveNav(current);
    }
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateActiveSection);
    }
  }, { passive: true });

  window.addEventListener('resize', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateActiveSection);
    }
  }, { passive: true });

  updateActiveSection();
}

/* ==========================================================================
   4. GALERIA DE TELAS DOS PROJETOS (MODAL & CARROSSEL / PASSADOR)
   ========================================================================== */
const projectGalleries = {
  pontosmart: {
    title: 'PontoSmart: Ponto Eletrônico & IA Facial',
    category: 'SaaS • Biometria Facial & PWA',
    liveUrl: 'https://homologacao.tisuportems.com.br',
    liveLabel: 'Testar em Homologação',
    slides: [
      {
        src: 'assets/project_pontosmart.png',
        caption: '[Desktop] Quiosque de Ponto com Reconhecimento Facial, Pausa de Privacidade e Cerca GPS'
      },
      {
        src: 'assets/pontosmart_mobile_quiosque.png',
        caption: '[Mobile] Quiosque de Ponto Eletrônico PWA em Tela Cheia para Smartphones e Tablets'
      }
    ]
  },
  portal_chamados: {
    title: 'Portal de Chamados & Service Desk',
    category: 'Helpdesk • Service Desk',
    liveUrl: 'https://portal.tisuportems.com.br',
    liveLabel: 'Acessar Portal de Chamados',
    slides: [
      {
        src: 'assets/project_portal_chamados.png',
        caption: 'Central de Atendimento & Helpdesk: Gestão de Tickets em Tempo Real e Controle de SLA'
      }
      /* Espaço reservado: adicione novos objetos { src: 'assets/...', caption: '...' } aqui quando desejar subir novas fotos reais */
    ]
  },
  health_monitor: {
    title: 'Central de Operações & Health Check (TI Suporte MS)',
    category: 'DevOps • Observabilidade',
    slides: [
      {
        src: 'assets/project_health_monitor.png',
        caption: 'Serviços Web & APIs: Monitoramento Ativo de Rotas HTTP, Uptime e Latências em Tempo Real'
      },
      {
        src: 'assets/project_health_storage.png',
        caption: 'Bancos de Dados & Storage: Volumetria e Cotas em Tempo Real de PostgreSQL (Supabase) e Cloudflare R2'
      },
      {
        src: 'assets/project_health_ssl.png',
        caption: 'Segurança & Compliance: Inspeção Diária de Certificados SSL/TLS e do Certificado A1 ICP-Brasil (Portaria 671)'
      }
    ]
  },
  tisuportems: {
    title: 'Site & Landing Page: TI Suporte MS',
    category: 'Web • Alta Conversão',
    liveUrl: 'https://tisuportems.com.br',
    liveLabel: 'Acessar Site Oficial',
    slides: [
      {
        src: 'assets/project_tisuportems.png',
        caption: 'Landing Page Corporativa B2B de Alta Conversão com Pontuação Máxima no Google Lighthouse'
      }
    ]
  },
  condo_access: {
    title: 'Condo Access: Portaria & Hóspedes Temporada',
    category: 'Portaria & Short-Stay • Doação em Produção',
    liveUrl: 'https://condo.tisuportems.com.br',
    liveLabel: 'Acessar Aplicação',
    slides: [
      {
        src: 'assets/project_condo_access.png',
        caption: 'Painel Principal (Visão Compacta): Resumo por Bloco e Apartamento com Titular, Hóspede e Placas Mercosul na Garagem'
      },
      {
        src: 'assets/project_condo_expandido.png',
        caption: 'Painel Principal (Visão Expandida): Detalhamento Completo de Moradores Fixos, Hóspedes de Temporada e Controle de Vagas'
      },
      {
        src: 'assets/project_condo_proprietario.png',
        caption: 'Portal Autônomo do Proprietário: Autoatendimento com Validação Dupla (CPF + Telefone/APT) para Autorizar Hóspedes Airbnb e Veículos'
      },
      {
        src: 'assets/project_condo_login.png',
        caption: 'Tela de Autenticação: Acesso de Portaria e Síndico com Atalho Direto ao Portal Autônomo do Proprietário'
      }
    ]
  },
  lp_patricia: {
    title: 'Dra. Patrícia Marandola: LP, CRM & Bot 24h',
    category: 'Web • CRM & Bot WhatsApp/IG',
    liveUrl: 'https://drapatriciamarandola.com.br/',
    liveLabel: 'Acessar Site Oficial',
    slides: [
      {
        src: 'assets/project_lp_patricia.jpg',
        caption: 'Landing Page Oficial (Tailwind local, CSP/HSTS e LGPD) integrada a CRM, Bot 24h WhatsApp/Instagram e Google Agenda'
      }
    ]
  },
  lp_ld_extintores: {
    title: 'LD Extintores: Site & Simulador de Orçamento',
    category: 'Web • Em Fase de Aprovação',
    liveUrl: 'https://mickael-soares.github.io/lp-lde-extintores/',
    liveLabel: 'Ver Prévia Online',
    slides: [
      {
        src: 'assets/project_lp_ld_extintores.jpg',
        caption: 'Prévia em Fase de Aprovação: Site Institucional Multipágina com Simulador Interativo de Orçamento no WhatsApp'
      }
    ]
  },
  lp_encanto_mesa: {
    title: 'Encanto na Mesa CBA: Festas & Pegue e Monte',
    category: 'Web • Catálogo Interativo',
    liveUrl: 'https://encantonamesacba.com.br/',
    liveLabel: 'Acessar Site Oficial',
    slides: [
      {
        src: 'assets/project_lp_encanto_mesa.jpg',
        caption: 'Landing Page Responsiva com Catálogo Interativo de Temas e Conversão Direta via WhatsApp'
      }
    ]
  },
  lp_mimos_titias: {
    title: 'Ateliê Mimos das Titias: Mini Festa & Papelaria',
    category: 'Web • Em Fase de Aprovação',
    liveUrl: 'https://mickael-soares.github.io/lp-mimos-das-titias/',
    liveLabel: 'Ver Prévia Online',
    slides: [
      {
        src: 'assets/project_lp_mimos_titias.jpg',
        caption: 'Prévia em Fase de Aprovação: Landing Page com Montador de Orçamento Interativo Integrado ao WhatsApp'
      }
    ]
  }
};

function initProjectGalleryModal() {
  const modalEl = document.getElementById('projectGalleryModal');
  if (!modalEl) return;

  const modalTitle = document.getElementById('galleryModalLabel');
  const modalCategory = document.getElementById('galleryModalCategory');
  const slidesContainer = document.getElementById('gallerySlides');
  const indicatorsContainer = document.getElementById('galleryIndicators');
  const captionEl = document.getElementById('gallerySlideCaption');
  const counterEl = document.getElementById('gallerySlideCounter');
  const liveLinkEl = document.getElementById('galleryLiveLink');
  const liveLabelEl = document.getElementById('galleryLiveLabel');
  const prevBtn = document.getElementById('galleryPrevBtn');
  const nextBtn = document.getElementById('galleryNextBtn');
  const carouselEl = document.getElementById('galleryCarousel');

  const galleryTriggers = document.querySelectorAll('[data-gallery-project]');
  let currentProjectSlides = [];

  galleryTriggers.forEach(trigger => {
    trigger.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        trigger.click();
      }
    });
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const projectId = trigger.getAttribute('data-gallery-project');
      const project = projectGalleries[projectId];
      if (!project) return;

      currentProjectSlides = project.slides;
      modalTitle.textContent = project.title;
      modalCategory.textContent = project.category;

      if (liveLinkEl && liveLabelEl) {
        if (project.liveUrl) {
          liveLinkEl.href = project.liveUrl;
          liveLabelEl.textContent = project.liveLabel || 'Acessar Sistema';
          liveLinkEl.style.display = 'inline-flex';
        } else {
          liveLinkEl.style.display = 'none';
        }
      }

      slidesContainer.innerHTML = '';
      indicatorsContainer.innerHTML = '';

      const totalSlides = project.slides.length;

      // Se tiver apenas 1 foto, esconde os botões do passador e os indicadores
      if (totalSlides <= 1) {
        prevBtn.style.display = 'none';
        nextBtn.style.display = 'none';
        indicatorsContainer.style.display = 'none';
      } else {
        prevBtn.style.display = 'flex';
        nextBtn.style.display = 'flex';
        indicatorsContainer.style.display = 'flex';
      }

      project.slides.forEach((slide, idx) => {
        // Indicador
        const indicator = document.createElement('button');
        indicator.type = 'button';
        indicator.setAttribute('data-bs-target', '#galleryCarousel');
        indicator.setAttribute('data-bs-slide-to', idx.toString());
        indicator.setAttribute('aria-label', `Slide ${idx + 1}`);
        if (idx === 0) {
          indicator.classList.add('active');
          indicator.setAttribute('aria-current', 'true');
        }
        indicatorsContainer.appendChild(indicator);

        // Slide
        const slideItem = document.createElement('div');
        slideItem.className = `carousel-item ${idx === 0 ? 'active' : ''}`;
        slideItem.innerHTML = `
          <div class="gallery-carousel-item">
            <img src="${slide.src}" alt="${slide.caption}" class="img-fluid" loading="lazy">
          </div>
        `;
        slidesContainer.appendChild(slideItem);
      });

      // Legenda e contador inicial
      updateCaptionAndCounter(0, totalSlides, project.slides);

      // Instância do Carrossel do Bootstrap
      const carouselInstance = bootstrap.Carousel.getOrCreateInstance(carouselEl, {
        interval: false,
        wrap: true,
        keyboard: true
      });
      carouselInstance.to(0);

      // Abre o Modal do Bootstrap
      const modalInstance = bootstrap.Modal.getOrCreateInstance(modalEl);
      modalInstance.show();
    });
  });

  if (carouselEl) {
    carouselEl.addEventListener('slid.bs.carousel', (event) => {
      if (currentProjectSlides && currentProjectSlides.length > 0) {
        updateCaptionAndCounter(event.to, currentProjectSlides.length, currentProjectSlides);
      }
    });
  }

  function updateCaptionAndCounter(index, total, slides) {
    if (captionEl && slides && slides[index]) {
      captionEl.textContent = slides[index].caption;
    }
    if (counterEl) {
      counterEl.textContent = `${index + 1} de ${total}`;
    }
  }
}

/* ==========================================================================
   5. SPLASH INTRO & PROGRESS BAR
   ========================================================================== */
function initIntroSplash() {
  const splash = document.getElementById('introSplash');
  if (!splash) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const alreadyShown = sessionStorage.getItem('portfolio-splash-shown') === '1';
  if (prefersReduced || alreadyShown) {
    splash.remove();
    return;
  }

  let closed = false;
  const closeSplash = () => {
    if (closed) return;
    closed = true;
    sessionStorage.setItem('portfolio-splash-shown', '1');
    splash.classList.add('is-hidden');
    setTimeout(() => splash.remove(), 600);
  };

  splash.addEventListener('click', closeSplash);
  setTimeout(closeSplash, 1100);
}

function initScrollProgress() {
  const bar = document.getElementById('scrollProgressBar');
  if (!bar) return;

  let ticking = false;
  const update = () => {
    ticking = false;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
    bar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }, { passive: true });
  update();
}

/* ==========================================================================
   6. HERO PARTICLES (CANVAS 2D LEVE)
   ========================================================================== */
function initHeroParticles() {
  const canvas = document.getElementById('heroParticles');
  if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let rafId = null;
  const pointer = { x: 0, y: 0 };
  const count = window.innerWidth < 768 ? 22 : 42;
  const particles = [];

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    width = canvas.width = Math.max(1, rect.width);
    height = canvas.height = Math.max(1, rect.height);
  }

  function seed() {
    particles.length = 0;
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 2.2 + 0.8,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.25,
        a: Math.random() * 0.45 + 0.15
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    const rgb = isLight ? '14, 116, 144' : '56, 189, 248';

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx + pointer.x * 0.0004;
      p.y += p.vy + pointer.y * 0.0004;

      if (p.x < -10) p.x = width + 10;
      if (p.x > width + 10) p.x = -10;
      if (p.y < -10) p.y = height + 10;
      if (p.y > height + 10) p.y = -10;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${rgb}, ${p.a})`;
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 115) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(${rgb}, ${(1 - dist / 115) * 0.14})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    rafId = requestAnimationFrame(draw);
  }

  resize();
  seed();
  draw();

  window.addEventListener('resize', () => {
    resize();
    seed();
  }, { passive: true });

  canvas.parentElement.addEventListener('mousemove', (e) => {
    const rect = canvas.parentElement.getBoundingClientRect();
    pointer.x = e.clientX - rect.width / 2;
    pointer.y = e.clientY - rect.height / 2;
  }, { passive: true });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    } else if (!document.hidden && !rafId) {
      draw();
    }
  });
}

/* ==========================================================================
   7. CARROSSEL 3D EM PERSPECTIVA
   ========================================================================== */
function init3DCarousel() {
  const track = document.getElementById('carousel3dTrack');
  const prevBtn = document.getElementById('c3dPrev');
  const nextBtn = document.getElementById('c3dNext');
  const dotsWrap = document.getElementById('c3dDots');
  if (!track) return;

  const cards = Array.from(track.querySelectorAll('.carousel-3d-card'));
  const total = cards.length;
  let active = 0;

  if (dotsWrap) {
    dotsWrap.innerHTML = '';
    cards.forEach((_, idx) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = `carousel-3d-dot ${idx === 0 ? 'is-active' : ''}`;
      dot.setAttribute('aria-label', `Ir para slide ${idx + 1}`);
      dot.addEventListener('click', () => {
        active = idx;
        render();
      });
      dotsWrap.appendChild(dot);
    });
  }

  function render() {
    const isMobile = window.innerWidth < 768;
    const xStep = isMobile ? 150 : 280;

    cards.forEach((card, idx) => {
      let diff = idx - active;
      if (diff > total / 2) diff -= total;
      if (diff < -total / 2) diff += total;

      const abs = Math.abs(diff);
      const isCenter = diff === 0;
      const translateX = diff * xStep;
      const translateZ = isCenter ? 140 : -abs * 110;
      const rotateY = diff * -26;
      const scale = isCenter ? 1 : Math.max(0.72, 1 - abs * 0.16);
      const opacity = isCenter ? 1 : abs === 1 ? 0.62 : 0;

      card.classList.toggle('is-active', isCenter);
      card.style.zIndex = String(10 - abs);
      card.style.opacity = String(opacity);
      card.style.pointerEvents = abs > 1 ? 'none' : 'auto';
      card.style.transform = `translate(-50%, -50%) translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`;
    });

    if (dotsWrap) {
      dotsWrap.querySelectorAll('.carousel-3d-dot').forEach((d, idx) => {
        d.classList.toggle('is-active', idx === active);
      });
    }
  }

  cards.forEach((card, idx) => {
    card.addEventListener('click', () => {
      if (idx !== active) {
        active = idx;
        render();
      } else {
        const galleryId = card.getAttribute('data-gallery-id');
        const trigger = galleryId ? document.querySelector(`[data-gallery-project="${galleryId}"]`) : null;
        if (trigger) trigger.click();
      }
    });
  });

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      active = (active - 1 + total) % total;
      render();
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      active = (active + 1) % total;
      render();
    });
  }

  window.addEventListener('resize', render, { passive: true });
  render();
}

/* ==========================================================================
   8. MONITOR SHOWCASE TABS
   ========================================================================== */
function initMonitorTabs() {
  const tabs = document.querySelectorAll('.monitor-tab');
  const imgs = document.querySelectorAll('[data-screen-img]');
  const caption = document.getElementById('monitorCaption');
  if (!tabs.length || !imgs.length) return;

  const captions = {
    health: 'Central de Operações: Uptime, rotas HTTP, latência e expiração SSL / A1 ICP-Brasil em tempo real.',
    condo: 'Condo Access: Painel de portaria, moradores, hóspedes Airbnb e placas Mercosul com RLS + LGPD.',
    portal: 'Portal de Chamados: Triagem de tickets, controle estrito de SLA, evidências e perfis RBAC.'
  };

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-screen');
      tabs.forEach(t => {
        const on = t === tab;
        t.classList.toggle('active', on);
        t.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      imgs.forEach(img => {
        img.classList.toggle('is-active', img.getAttribute('data-screen-img') === target);
      });
      if (caption && captions[target]) {
        caption.textContent = captions[target];
      }
    });
  });
}

/* ==========================================================================
   9. GSAP SCROLLTRIGGER (SCROLL NATIVO SEM DELAY)
   ========================================================================== */
function initMotionEngine() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!window.gsap || !window.ScrollTrigger) return;
  const gsap = window.gsap;
  gsap.registerPlugin(window.ScrollTrigger);

  // Hero entrance (safe from stuck opacity)
  gsap.from('.hero-avatar-wrapper, .hero-badge, .hero-title, .hero-contacts-bar, .hero-actions, .hero-tech-stack', {
    y: 24,
    opacity: 0,
    duration: 0.75,
    stagger: 0.08,
    ease: 'power3.out',
    delay: 0.35,
    clearProps: 'opacity,transform'
  });

  // Section headers reveal
  gsap.utils.toArray('.section-header').forEach(el => {
    gsap.from(el, {
      y: 26,
      opacity: 0,
      duration: 0.7,
      ease: 'power2.out',
      clearProps: 'opacity,transform',
      scrollTrigger: {
        trigger: el,
        start: 'top 86%',
        once: true
      }
    });
  });

  // Cards stagger reveal
  ['#technologies .tech-card', '#services .service-card', '#metodologia .process-step-card', '#sobre .timeline-item'].forEach(selector => {
    const items = gsap.utils.toArray(selector);
    if (!items.length) return;
    gsap.from(items, {
      y: 28,
      opacity: 0,
      duration: 0.65,
      stagger: 0.08,
      ease: 'power2.out',
      clearProps: 'opacity,transform',
      scrollTrigger: {
        trigger: items[0].closest('section'),
        start: 'top 78%',
        once: true
      }
    });
  });

  // Animated KPI counters (+10, 4, 5)
  document.querySelectorAll('.about-stat-value').forEach(el => {
    const raw = el.textContent.trim();
    const prefix = raw.startsWith('+') ? '+' : '';
    const num = parseInt(raw.replace(/\D/g, ''), 10);
    if (isNaN(num)) return;
    const obj = { val: 0 };
    gsap.to(obj, {
      val: num,
      duration: 1.4,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        once: true
      },
      onUpdate: () => {
        el.textContent = `${prefix}${Math.round(obj.val)}`;
      }
    });
  });

  // PontoSmart desktop -> mobile convergence scrub
  const convStage = document.getElementById('convergenceStage');
  if (convStage) {
    gsap.timeline({
      scrollTrigger: {
        trigger: '#pontosmartScene',
        start: 'top 75%',
        end: 'bottom 45%',
        scrub: true
      }
    })
      .fromTo('#convDesktop', { x: 24, scale: 0.94, opacity: 0.85 }, { x: -24, scale: 0.98, opacity: 1, ease: 'none' }, 0)
      .fromTo('#convPhone', { y: 80, rotate: -6, scale: 0.86 }, { y: -12, rotate: 0, scale: 1, ease: 'none' }, 0)
      .fromTo('#convBadgeA', { y: 30, x: -16 }, { y: -10, x: 8, ease: 'none' }, 0)
      .fromTo('#convBadgeB', { y: -20, x: 18 }, { y: 12, x: -6, ease: 'none' }, 0);
  }

  // Split reveal on desktop
  if (window.innerWidth >= 768 && document.getElementById('splitReveal')) {
    gsap.timeline({
      scrollTrigger: {
        trigger: '#splitReveal',
        start: 'top 80%',
        end: 'center 42%',
        scrub: true
      }
    })
      .to('#splitLeft', { xPercent: -92, opacity: 0.15, ease: 'none' }, 0)
      .to('#splitRight', { xPercent: 92, opacity: 0.15, ease: 'none' }, 0)
      .to('.split-seam', { opacity: 0, scaleY: 0.2, ease: 'none' }, 0);
  }

  // Monitor showcase subtle depth rise
  const monitorFrame = document.getElementById('monitorFrame');
  if (monitorFrame) {
    gsap.from(monitorFrame, {
      y: 42,
      scale: 0.95,
      opacity: 0,
      duration: 0.85,
      ease: 'power3.out',
      clearProps: 'opacity,transform',
      scrollTrigger: {
        trigger: '#monitorShowcase',
        start: 'top 76%',
        once: true
      }
    });
  }
}
