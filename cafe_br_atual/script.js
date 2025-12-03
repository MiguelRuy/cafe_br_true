document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('header');
  const hamburger = document.querySelector('.hamburger');
  const nav = document.getElementById('main-nav');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');
  const btnTopo = document.querySelector('.btn-topo');
  const form = document.getElementById('contato-form');
  const feedback = document.getElementById('form-feedback');

  /* ============================
     MENU HAMBÚRGUER
  ============================ */
  if (hamburger && nav) {
    hamburger.addEventListener('click', () => {
      const isOpen = hamburger.classList.toggle('open');
      nav.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }

  /* Fechar menu ao clicar em um link (mobile) + rolagem suave */
  navLinks.forEach(link => {
    link.addEventListener('click', event => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        event.preventDefault();
        const alvo = document.querySelector(href);
        if (alvo) {
          const headerAltura = header ? header.offsetHeight : 0;
          const posicao = alvo.getBoundingClientRect().top + window.scrollY - headerAltura + 5;

          window.scrollTo({
            top: posicao,
            behavior: 'smooth'
          });
        }
      }

      if (window.innerWidth <= 768 && hamburger && nav) {
        hamburger.classList.remove('open');
        nav.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      }
    });
  });

  /* ============================
     DESTACAR LINK DA SEÇÃO ATUAL
  ============================ */
  function atualizarNavAtiva() {
    const scrollPos = window.scrollY;
    const headerAltura = header ? header.offsetHeight + 10 : 10;

    let secaoAtualId = null;

    sections.forEach(section => {
      const topo = section.offsetTop - headerAltura - 30;
      const fundo = topo + section.offsetHeight;
      if (scrollPos >= topo && scrollPos < fundo) {
        secaoAtualId = section.id;
      }
    });

    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (!href || !href.startsWith('#')) return;

      const id = href.substring(1);
      if (id === secaoAtualId) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  /* ============================
     HEADER ENCOLHENDO NO SCROLL
     + BOTÃO VOLTAR AO TOPO
  ============================ */
  function aoRolar() {
    const y = window.scrollY;

    if (header) {
      if (y > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }

    if (btnTopo) {
      if (y > 400) {
        btnTopo.classList.add('show');
      } else {
        btnTopo.classList.remove('show');
      }
    }

    atualizarNavAtiva();
  }

  window.addEventListener('scroll', aoRolar);
  aoRolar(); // chama uma vez ao carregar

  if (btnTopo) {
    btnTopo.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  /* ============================
     VALIDAÇÃO SIMPLES DO FORM
  ============================ */
  if (form && feedback) {
    form.addEventListener('submit', event => {
      event.preventDefault();

      const nome = form.nome.value.trim();
      const email = form.email.value.trim();
      const mensagem = form.mensagem.value.trim();

      let erros = [];

      if (nome.length < 3) {
        erros.push('O nome deve ter pelo menos 3 caracteres.');
      }

      if (!email.includes('@') || !email.includes('.')) {
        erros.push('Informe um e-mail válido.');
      }

      if (mensagem.length < 10) {
        erros.push('A mensagem deve ter pelo menos 10 caracteres.');
      }

      if (erros.length > 0) {
        feedback.textContent = erros.join(' ');
        feedback.classList.remove('sucesso');
        feedback.classList.add('erro');
        return;
      }

      feedback.textContent = 'Mensagem enviada com sucesso! (Simulação)';
      feedback.classList.remove('erro');
      feedback.classList.add('sucesso');

      form.reset();

      setTimeout(() => {
        feedback.textContent = '';
        feedback.classList.remove('sucesso');
      }, 3000);
    });
  }
});
