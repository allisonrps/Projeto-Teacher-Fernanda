/* ==========================================================================
   TEACHER FERNANDA — INTERACTIVITY, HERO ANIMATIONS & SMOOTH COLOR MORPHING
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const root = document.documentElement;
  const header = document.getElementById('siteHeader');
  const scrollProgressBar = document.getElementById('scrollProgressBar');
  const cursorAuraGlow = document.getElementById('cursorAuraGlow');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mainNav = document.getElementById('mainNav');
  const navLinks = document.querySelectorAll('.nav-link');
  const colorSections = Array.from(document.querySelectorAll('.color-section'));
  const motifs = Array.from(document.querySelectorAll('[data-speed]'));

  /* ------------------------------------------------------------------------
     1. COLOR PARSING & CONTINUOUS SCROLL-DRIVEN COLOR INTERPOLATION
     ------------------------------------------------------------------------ */
  function parseColor(str) {
    if (!str) return [11, 4, 22, 1];
    const clean = str.trim();
    if (clean.startsWith('#')) {
      const hex = clean.slice(1);
      const full = hex.length === 3
        ? hex.split('').map((c) => c + c).join('')
        : hex;
      const num = parseInt(full, 16);
      return [(num >> 16) & 255, (num >> 8) & 255, num & 255, 1];
    }
    const match = clean.match(/rgba?\(([^)]+)\)/);
    if (match) {
      const parts = match[1].split(',').map((v) => parseFloat(v.trim()));
      return [parts[0] || 0, parts[1] || 0, parts[2] || 0, parts[3] !== undefined ? parts[3] : 1];
    }
    return [11, 4, 22, 1];
  }

  function mixRgba(c1, c2, t) {
    const clamped = Math.max(0, Math.min(1, t));
    const r = Math.round(c1[0] + (c2[0] - c1[0]) * clamped);
    const g = Math.round(c1[1] + (c2[1] - c1[1]) * clamped);
    const b = Math.round(c1[2] + (c2[2] - c1[2]) * clamped);
    const a = +(c1[3] + (c2[3] - c1[3]) * clamped).toFixed(3);
    return `rgba(${r}, ${g}, ${b}, ${a})`;
  }

  const sectionPalettes = colorSections.map((sec) => ({
    el: sec,
    id: sec.id,
    bgTop: parseColor(sec.dataset.bgTop),
    bgBottom: parseColor(sec.dataset.bgBottom),
    orb1: parseColor(sec.dataset.orb1),
    orb2: parseColor(sec.dataset.orb2),
    orb3: parseColor(sec.dataset.orb3),
  }));

  let ticking = false;

  function updateScrollEffects() {
    const scrollY = window.scrollY;
    const viewportMid = scrollY + window.innerHeight * 0.48;

    // Overlaid Header Glass State
    if (scrollY > 36) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Top Glowing Scroll Progress Laser Bar
    if (scrollProgressBar) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;
      scrollProgressBar.style.width = `${pct.toFixed(2)}%`;
    }

    // Parallax Thematic Language-Teacher Motifs
    for (let i = 0; i < motifs.length; i++) {
      const m = motifs[i];
      const speed = parseFloat(m.dataset.speed || '0.1');
      m.style.transform = `translate3d(0, ${scrollY * speed}px, 0)`;
    }

    // Smooth RGB Interpolation Across Sections
    if (sectionPalettes.length > 0) {
      const centers = sectionPalettes.map((p) => {
        const rect = p.el.getBoundingClientRect();
        return scrollY + rect.top + rect.height * 0.45;
      });

      let idxA = 0;
      let idxB = 0;
      let factor = 0;

      if (viewportMid <= centers[0]) {
        idxA = 0;
        idxB = 0;
        factor = 0;
      } else if (viewportMid >= centers[centers.length - 1]) {
        idxA = centers.length - 1;
        idxB = centers.length - 1;
        factor = 0;
      } else {
        for (let i = 0; i < centers.length - 1; i++) {
          if (viewportMid >= centers[i] && viewportMid <= centers[i + 1]) {
            idxA = i;
            idxB = i + 1;
            const span = centers[i + 1] - centers[i] || 1;
            factor = (viewportMid - centers[i]) / span;
            break;
          }
        }
      }

      const palA = sectionPalettes[idxA];
      const palB = sectionPalettes[idxB];

      root.style.setProperty('--bg-top', mixRgba(palA.bgTop, palB.bgTop, factor));
      root.style.setProperty('--bg-bottom', mixRgba(palA.bgBottom, palB.bgBottom, factor));
      root.style.setProperty('--orb-1', mixRgba(palA.orb1, palB.orb1, factor));
      root.style.setProperty('--orb-2', mixRgba(palA.orb2, palB.orb2, factor));
      root.style.setProperty('--orb-3', mixRgba(palA.orb3, palB.orb3, factor));

      const activeId = factor < 0.5 ? palA.id : palB.id;
      navLinks.forEach((link) => {
        link.classList.toggle('active', link.dataset.section === activeId);
      });
    }

    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(updateScrollEffects);
      ticking = true;
    }
  }, { passive: true });

  updateScrollEffects();

  /* ------------------------------------------------------------------------
     2. SCROLL REVEAL OBSERVER (SMOOTH ENTRANCES)
     ------------------------------------------------------------------------ */
  const revealItems = document.querySelectorAll('.reveal-up, .reveal-scale');
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
  );

  revealItems.forEach((item) => revealObserver.observe(item));

  /* ------------------------------------------------------------------------
     3. TEACHER FERNANDA LANGUAGE-THEMED HERO STAGE (HOVER & CLICK REACTIONS)
     ------------------------------------------------------------------------ */
  const langPills = Array.from(document.querySelectorAll('.lang-pill'));
  const langScenes = Array.from(document.querySelectorAll('.lang-scene'));
  const langCardSets = Array.from(document.querySelectorAll('.lang-card-set'));
  const orbitTextContent = document.getElementById('orbitTextContent');
  const heroStageWrap = document.getElementById('heroStageWrap');
  const fernandaStage = document.getElementById('fernandaStage');
  const studentLangSelect = document.getElementById('studentLang');

  const langConfig = {
    ingles: {
      selectValue: 'Inglês',
      orbit: 'HELLO! • BRITISH & AMERICAN ENGLISH • FLUENCY • PRIVATE CLASSES • 2027 •',
    },
    espanhol: {
      selectValue: 'Espanhol',
      orbit: '¡HOLA! • ESPAÑOL DINÁMICO • VIAJES & NEGOCIOS • CLASES PARTICULARES • 2027 •',
    },
    italiano: {
      selectValue: 'Italiano',
      orbit: 'CIAO! • LINGUA ITALIANA • CULTURA, VIAGGI & CITTADINANZA • AURA • 2027 •',
    },
    portugues: {
      selectValue: 'Português',
      orbit: 'OLÁ! • LÍNGUA PORTUGUESA • REDAÇÃO, GRAMÁTICA & FLUIDEZ • AURA • 2027 •',
    },
    libras: {
      selectValue: 'Libras',
      orbit: 'LIBRAS • LÍNGUA BRASILEIRA DE SINAIS • COMUNICAÇÃO & INCLUSÃO • 2027 •',
    },
    conversacao: {
      selectValue: 'Conversação em Inglês',
      orbit: 'LET’S TALK! • 100% SPEAKING & LISTENING • ZERO TRAVAS • CONFIANÇA • 2027 •',
    },
    reforco: {
      selectValue: 'Reforço Escolar',
      orbit: 'REFORÇO ESCOLAR • PROVAS, TAREFAS & NOTAS ALTAS • BASE SÓLIDA • 2027 •',
    },
  };

  let switchTimeout = null;

  function activateLanguageTheme(index, syncSelect = false) {
    const pill = langPills[index];
    if (!pill) return;
    const lang = pill.dataset.lang || 'ingles';

    langPills.forEach((p, idx) => p.classList.toggle('active', idx === index));

    if (fernandaStage) {
      fernandaStage.dataset.theme = lang;
      fernandaStage.classList.add('theme-switching');
      if (switchTimeout) clearTimeout(switchTimeout);
      switchTimeout = setTimeout(() => {
        fernandaStage.classList.remove('theme-switching');
      }, 420);
    }

    langScenes.forEach((scene) => {
      scene.classList.toggle('active', scene.dataset.scene === lang);
    });

    langCardSets.forEach((set) => {
      set.classList.toggle('active', set.dataset.scene === lang);
    });

    if (orbitTextContent && langConfig[lang]) {
      orbitTextContent.textContent = langConfig[lang].orbit;
    }

    if (syncSelect && studentLangSelect && langConfig[lang]) {
      studentLangSelect.value = langConfig[lang].selectValue;
    }
  }

  langPills.forEach((pill, index) => {
    pill.addEventListener('mouseenter', () => activateLanguageTheme(index, false));
    pill.addEventListener('focus', () => activateLanguageTheme(index, false));
    pill.addEventListener('click', () => activateLanguageTheme(index, true));
  });

  if (heroStageWrap && fernandaStage) {
    heroStageWrap.addEventListener('mousemove', (e) => {
      const rect = heroStageWrap.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width - 0.5;
      const relY = (e.clientY - rect.top) / rect.height - 0.5;
      const tiltX = (relX * 8).toFixed(2);
      const tiltY = (-relY * 6).toFixed(2);
      fernandaStage.style.setProperty('--tilt-x', `${tiltX}deg`);
      fernandaStage.style.setProperty('--tilt-y', `${tiltY}deg`);
    });

    heroStageWrap.addEventListener('mouseleave', () => {
      fernandaStage.style.setProperty('--tilt-x', '0deg');
      fernandaStage.style.setProperty('--tilt-y', '0deg');
    });
  }

  /* ------------------------------------------------------------------------
     4. MOBILE NAVIGATION TOGGLE & LANGUAGE PRESELECT LINKS
     ------------------------------------------------------------------------ */
  if (mobileMenuBtn && mainNav) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('mobile-open');
      mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('mobile-open');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  document.querySelectorAll('[data-preselect]').forEach((link) => {
    link.addEventListener('click', () => {
      const lang = link.dataset.preselect;
      if (studentLangSelect && lang) {
        const targetVal = lang === 'Conversação' ? 'Conversação em Inglês' : lang;
        studentLangSelect.value = targetVal;
      }
    });
  });

  /* ------------------------------------------------------------------------
     5. RESERVA 2027 FORM -> E-MAIL SUBMISSION WITH STUDENT PHONE FOR CALLBACK
     ------------------------------------------------------------------------ */
  const reservaForm = document.getElementById('reservaForm');
  const studentPhoneInput = document.getElementById('studentPhone');
  const formFeedback = document.getElementById('formFeedback');
  const btnSubmitText = document.getElementById('btnSubmitText');
  const btnSubmitReserva = document.getElementById('btnSubmitReserva');

  // Auto-format Brazilian phone input: (XX) XXXXX-XXXX
  if (studentPhoneInput) {
    studentPhoneInput.addEventListener('input', (e) => {
      let digits = e.target.value.replace(/\D/g, '').slice(0, 11);
      if (digits.length > 6) {
        const splitIdx = digits.length === 11 ? 7 : 6;
        e.target.value = `(${digits.slice(0, 2)}) ${digits.slice(2, splitIdx)}-${digits.slice(splitIdx)}`;
      } else if (digits.length > 2) {
        e.target.value = `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
      } else if (digits.length > 0) {
        e.target.value = `(${digits}`;
      }
    });
  }

  if (reservaForm) {
    reservaForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = document.getElementById('studentName').value.trim();
      const phone = document.getElementById('studentPhone').value.trim();
      const email = document.getElementById('studentEmail').value.trim();
      const lang = document.getElementById('studentLang').value;
      const period = document.getElementById('studentPeriod').value;
      const goal = document.getElementById('studentGoal').value;

      const subject = `Reserva de Aulas 2027 — ${name} (${lang})`;
      const plainBody = [
        `Nova solicitação de Reserva para Aulas em 2027:`,
        ``,
        `Nome do(a) aluno(a): ${name}`,
        `Telefone para retorno: ${phone}`,
        `E-mail do(a) aluno(a): ${email}`,
        `Idioma / Modalidade: ${lang}`,
        `Turno preferido: ${period}`,
        `Objetivo principal: ${goal}`,
      ].join('\n');

      const mailtoHref = `mailto:fernandasanaiotinogueira@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(plainBody)}`;

      if (btnSubmitReserva && btnSubmitText) {
        btnSubmitReserva.disabled = true;
        btnSubmitText.textContent = 'Enviando por e-mail...';
      }

      try {
        const res = await fetch('https://formsubmit.co/ajax/fernandasanaiotinogueira@gmail.com', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            _subject: subject,
            _replyto: email,
            _template: 'table',
            Nome: name,
            'Telefone para Retorno': phone,
            Email: email,
            Modalidade: lang,
            'Turno Preferido': period,
            'Objetivo 2027': goal,
          }),
        });

        if (!res.ok) throw new Error('Fallback mailto');

        if (formFeedback) {
          formFeedback.hidden = false;
          formFeedback.innerHTML = `✨ <strong>Reserva enviada por e-mail!</strong> A Teacher Fernanda responde super rápido e entrará em contato com você pelo número <strong>${phone}</strong>.`;
        }
        reservaForm.reset();
      } catch (_err) {
        window.location.href = mailtoHref;
        if (formFeedback) {
          formFeedback.hidden = false;
          formFeedback.innerHTML = `✉️ Preparamos seu e-mail para a Teacher Fernanda! Caso seu aplicativo não tenha aberto automaticamente, <a href="${mailtoHref}">clique aqui para enviar</a>. Ela retornará rapidinho para <strong>${phone}</strong>!`;
        }
      } finally {
        if (btnSubmitReserva && btnSubmitText) {
          btnSubmitReserva.disabled = false;
          btnSubmitText.textContent = 'Enviar Reserva por E-mail';
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     6. INTERACTIVE TIMELINE (HORIZONTAL ON DESKTOP / VERTICAL ON MOBILE)
     ------------------------------------------------------------------------ */
  const htTrack = document.getElementById('htTrack');
  const htNodes = Array.from(document.querySelectorAll('.ht-node'));
  const htRailFill = document.getElementById('htRailFill');
  const htRailOrb = document.getElementById('htRailOrb');
  const htSpotlightBar = document.getElementById('htSpotlightBar');
  const htSpotTag = document.getElementById('htSpotTag');
  const htSpotTitle = document.getElementById('htSpotTitle');
  const htSpotDesc = document.getElementById('htSpotDesc');

  function activateTimelineNode(idx) {
    const node = htNodes[idx];
    if (!node) return;

    htNodes.forEach((n, i) => n.classList.toggle('active', i === idx));

    const total = htNodes.length;
    const pct = total > 1 ? (idx / (total - 1)) * 100 : 0;

    if (htRailFill) htRailFill.style.width = `${pct}%`;
    if (htRailOrb) htRailOrb.style.left = `${pct}%`;
    if (htTrack) htTrack.style.setProperty('--v-pct', `${pct}%`);

    if (htSpotTag && node.dataset.tag) htSpotTag.textContent = node.dataset.tag;
    if (htSpotTitle && node.dataset.title) htSpotTitle.textContent = node.dataset.title;
    if (htSpotDesc && node.dataset.desc) htSpotDesc.textContent = node.dataset.desc;

    if (htSpotlightBar) {
      htSpotlightBar.classList.remove('spot-pop');
      void htSpotlightBar.offsetWidth;
      htSpotlightBar.classList.add('spot-pop');
    }
  }

  htNodes.forEach((node, idx) => {
    node.addEventListener('mouseenter', () => activateTimelineNode(idx));
    node.addEventListener('focus', () => activateTimelineNode(idx));
    node.addEventListener('click', () => activateTimelineNode(idx));
  });

  if (htNodes.length > 0) {
    activateTimelineNode(0);
  }

  /* ------------------------------------------------------------------------
     7. CENTERED 3D-TILTING SISTEMA AURA SHOWCASE & SURROUNDING BALLOONS
     ------------------------------------------------------------------------ */
  const auraShowcaseWrap = document.getElementById('auraShowcaseWrap');
  const auraTiltAssembly = document.getElementById('auraTiltAssembly');
  const auraScreenGlare = document.getElementById('auraScreenGlare');
  const auraBrowserUrl = document.getElementById('auraBrowserUrl');
  const auraScreens = Array.from(document.querySelectorAll('.aura-screen-img'));
  const auraBalloons = Array.from(document.querySelectorAll('.aura-balloon'));

  let balloonHoverActive = false;

  function activateAuraBalloon(balloon, applyTilt = true) {
    if (!balloon) return;
    const screenKey = balloon.dataset.targetScreen || 'portal';
    const urlText = balloon.dataset.url;
    const colorKey = balloon.dataset.color || 'orchid';

    auraBalloons.forEach((b) => b.classList.toggle('active', b === balloon));
    auraScreens.forEach((img) => img.classList.toggle('active', img.dataset.screen === screenKey));

    if (auraBrowserUrl && urlText) {
      auraBrowserUrl.textContent = urlText;
    }

    if (auraTiltAssembly) {
      auraTiltAssembly.dataset.auraColor = colorKey;
      if (applyTilt && window.innerWidth > 1024) {
        const tx = balloon.dataset.tiltX || '0';
        const ty = balloon.dataset.tiltY || '0';
        auraTiltAssembly.style.setProperty('--aura-tilt-x', `${tx}deg`);
        auraTiltAssembly.style.setProperty('--aura-tilt-y', `${ty}deg`);
      }
    }
  }

  auraBalloons.forEach((balloon) => {
    balloon.addEventListener('mouseenter', () => {
      balloonHoverActive = true;
      activateAuraBalloon(balloon, true);
    });
    balloon.addEventListener('mouseleave', () => {
      balloonHoverActive = false;
    });
    balloon.addEventListener('focus', () => {
      activateAuraBalloon(balloon, true);
    });
    balloon.addEventListener('click', () => {
      activateAuraBalloon(balloon, true);
    });
  });

  if (auraShowcaseWrap && auraTiltAssembly) {
    auraShowcaseWrap.addEventListener('mousemove', (e) => {
      if (window.innerWidth <= 1024) return;
      const rect = auraShowcaseWrap.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width;
      const relY = (e.clientY - rect.top) / rect.height;

      if (auraScreenGlare) {
        auraScreenGlare.style.setProperty('--glare-x', `${(relX * 100).toFixed(1)}%`);
        auraScreenGlare.style.setProperty('--glare-y', `${(relY * 100).toFixed(1)}%`);
      }

      if (!balloonHoverActive) {
        const tiltX = ((relX - 0.5) * 14).toFixed(2);
        const tiltY = (-(relY - 0.5) * 10).toFixed(2);
        auraTiltAssembly.style.setProperty('--aura-tilt-x', `${tiltX}deg`);
        auraTiltAssembly.style.setProperty('--aura-tilt-y', `${tiltY}deg`);
      }
    });

    auraShowcaseWrap.addEventListener('mouseleave', () => {
      balloonHoverActive = false;
      auraTiltAssembly.style.setProperty('--aura-tilt-x', '0deg');
      auraTiltAssembly.style.setProperty('--aura-tilt-y', '0deg');
    });
  }

  /* ------------------------------------------------------------------------
     8. GLOBAL INTERACTIVITY: 3D CARD SPOTLIGHT TILT, MAGNETIC CTAS & CURSOR GLOW
     ------------------------------------------------------------------------ */
  const interactiveCards = document.querySelectorAll('.track-card, .lang-card, .testimonial-card');
  interactiveCards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rx = (-((y / rect.height) - 0.5) * 7).toFixed(2);
      const ry = (((x / rect.width) - 0.5) * 7).toFixed(2);

      card.style.setProperty('--mx', `${x}px`);
      card.style.setProperty('--my', `${y}px`);
      card.style.setProperty('--card-rx', `${rx}deg`);
      card.style.setProperty('--card-ry', `${ry}deg`);
      card.style.setProperty('--card-lift', '-6px');
    });

    card.addEventListener('mouseleave', () => {
      card.style.setProperty('--card-rx', '0deg');
      card.style.setProperty('--card-ry', '0deg');
      card.style.setProperty('--card-lift', '0px');
    });
  });

  const magneticBtns = document.querySelectorAll('.btn-reserve-hero, .btn-header-cta, .btn-lattes, .btn-submit-reserva');
  magneticBtns.forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const dx = ((e.clientX - (rect.left + rect.width / 2)) * 0.16).toFixed(1);
      const dy = ((e.clientY - (rect.top + rect.height / 2)) * 0.22).toFixed(1);
      btn.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });

  if (cursorAuraGlow && window.matchMedia('(pointer: fine)').matches) {
    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.4;
    let currentX = targetX;
    let currentY = targetY;

    window.addEventListener('mousemove', (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
    }, { passive: true });

    function animateCursorAura() {
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;
      cursorAuraGlow.style.transform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0)`;
      window.requestAnimationFrame(animateCursorAura);
    }
    window.requestAnimationFrame(animateCursorAura);
  }
});
