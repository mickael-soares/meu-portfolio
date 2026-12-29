/**
 * PORTFÓLIO DE DESENVOLVIMENTO DE SOFTWARE - LOGICA INTERATIVA
 * Desenvolvedor: Mickael Dias Soares
 * Stack: Node.js, PostgreSQL, PWA, IA Facial, Cloudflare Workers, Bootstrap 5
 */

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initProjectFilters();
  initSmoothScroll();
  initProjectGalleryModal();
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
        }, 50);
      } else {
        card.style.opacity = '0';
        card.style.transform = 'scale(0.95)';
        card._filterTimeout = setTimeout(() => {
          card.style.display = 'none';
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
  agendamento_saas: {
    title: 'Agendamento Online - Multi-Segmento SaaS',
    category: 'SaaS • Multi-Segmento',
    liveUrl: 'https://agendamento.tisuportems.com.br',
    liveLabel: 'Acessar Sistema Online',
    slides: [
      {
        src: 'assets/project_agendamento.png',
        caption: 'Painel da Empresa - Visão Geral de Atendimentos, Profissionais, Salas e Clientes'
      },
      {
        src: 'assets/project_agendamento_login.png',
        caption: 'Tela de Autenticação e Entrada no Sistema Multi-tenant'
      }
    ]
  },
  cobranca_saas: {
    title: 'Sistema de Cobrança',
    category: 'Fintech • Cobrança & Mensageria',
    liveUrl: 'https://cobranca.tisuportems.com.br',
    liveLabel: 'Acessar Sistema Online',
    slides: [
      {
        src: 'assets/project_cobranca.png',
        caption: 'Gestão de Equipe, Perfis e Simulação de Disparo de Régua Automatizada (WhatsApp / PIX)'
      },
      {
        src: 'assets/project_cobranca_login.png',
        caption: 'Portal TISUPORTEMS PAY - Acesso Seguro com Autenticação e Perfis'
      }
    ]
  },

  pontosmart: {
    title: 'PontoSmart - Ponto Eletrônico & IA Facial',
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
        caption: 'Central de Atendimento & Helpdesk - Gestão de Tickets em Tempo Real e Controle de SLA'
      }
      /* Espaço reservado: adicione novos objetos { src: 'assets/...', caption: '...' } aqui quando desejar subir novas fotos reais */
    ]
  },
  health_monitor: {
    title: 'Central de Operações & Health Check - TI Suporte MS',
    category: 'DevOps • Observabilidade',
    slides: [
      {
        src: 'assets/project_health_monitor.png',
        caption: 'Serviços Web & APIs - Monitoramento Ativo de Rotas HTTP, Uptime e Latências em Tempo Real'
      },
      {
        src: 'assets/project_health_storage.png',
        caption: 'Bancos de Dados & Storage - Volumetria e Cotas em Tempo Real de PostgreSQL (Supabase) e Cloudflare R2'
      },
      {
        src: 'assets/project_health_ssl.png',
        caption: 'Segurança & Compliance - Inspeção Diária de Certificados SSL/TLS e do Certificado A1 ICP-Brasil (Portaria 671)'
      }
    ]
  },
  tisuportems: {
    title: 'Site & Landing Page - TI Suporte MS',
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
    title: 'Condo Access - Portaria & Hóspedes Temporada',
    category: 'Portaria & Short-Stay • Doação em Produção',
    liveUrl: 'https://condo.tisuportems.com.br',
    liveLabel: 'Acessar Aplicação',
    slides: [
      {
        src: 'assets/project_condo_access.png',
        caption: 'Painel Principal (Visão Compacta) - Resumo por Bloco e Apartamento com Titular, Hóspede e Placas Mercosul na Garagem'
      },
      {
        src: 'assets/project_condo_expandido.png',
        caption: 'Painel Principal (Visão Expandida) - Detalhamento Completo de Moradores Fixos, Hóspedes de Temporada e Controle de Vagas'
      },
      {
        src: 'assets/project_condo_proprietario.png',
        caption: 'Portal Autônomo do Proprietário - Autoatendimento com Validação Dupla (CPF + Telefone/APT) para Autorizar Hóspedes Airbnb e Veículos'
      },
      {
        src: 'assets/project_condo_login.png',
        caption: 'Tela de Autenticação - Acesso de Portaria e Síndico com Atalho Direto ao Portal Autônomo do Proprietário'
      }
    ]
  },
  lp_patricia: {
    title: 'Dra. Patrícia Marandola - LP, CRM & Bot 24h',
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
    title: 'LD Extintores - Site & Simulador de Orçamento',
    category: 'Web • Em Fase de Aprovação',
    liveUrl: 'https://mickael-soares.github.io/lp-lde-extintores/',
    liveLabel: 'Ver Prévia Online',
    slides: [
      {
        src: 'assets/project_lp_ld_extintores.jpg',
        caption: 'Prévia em Fase de Aprovação - Site Institucional Multipágina com Simulador Interativo de Orçamento no WhatsApp'
      }
    ]
  },
  lp_encanto_mesa: {
    title: 'Encanto na Mesa CBA - Festas & Pegue e Monte',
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
    title: 'Ateliê Mimos das Titias - Mini Festa & Papelaria',
    category: 'Web • Em Fase de Aprovação',
    liveUrl: 'https://mickael-soares.github.io/lp-mimos-das-titias/',
    liveLabel: 'Ver Prévia Online',
    slides: [
      {
        src: 'assets/project_lp_mimos_titias.jpg',
        caption: 'Prévia em Fase de Aprovação - Landing Page com Montador de Orçamento Interativo Integrado ao WhatsApp'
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
