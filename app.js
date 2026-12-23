(() => {
  'use strict';

  const STORAGE_KEY = 'ruta_pro_state_v1';

  // ---------------- DATA: ROADMAP ----------------
  const ROADMAP = [
    {
      id: 'semana1',
      emoji: '🚀',
      title: 'Arranque · Semana 1',
      sub: 'Preparar tu sistema sin gastar $1',
      items: [
        { id: 's1-1', text: 'Dividir libreta en 2 mitades (Inglés diario / Redes y AWS)' },
        { id: 's1-2', text: 'Hacer examen gratis en EF SET y anotar tu nivel exacto' },
        { id: 's1-3', text: 'Cambiar idioma de tu celular y tu PC personal a inglés' },
        { id: 's1-4', text: 'Crear cuenta gratuita en Cisco Skills for All (Networking Basics)' },
        { id: 's1-5', text: 'Crear cuenta gratuita en AWS Skill Builder' },
        { id: 's1-6', text: 'Escribir tus primeras 5 frases en inglés y leerlas en voz alta' }
      ]
    },
    {
      id: 'fase1',
      emoji: '🌐',
      title: 'Fase 1 · Redes y Diagnóstico',
      sub: 'Meses 1–2 · Entender por qué se desconecta todo',
      items: [
        { id: 'f1-1', text: 'Módulo 1–2: Cómo viajan los datos, IPv4, routers y switches' },
        { id: 'f1-2', text: 'Dominar DNS, puertos, NAT y reglas básicas de Firewall' },
        { id: 'f1-3', text: 'Entender VPN, latencia, ancho de banda y pérdida de paquetes' },
        { id: 'f1-4', text: 'Completar Cisco Networking Basics y obtener insignia digital' },
        { id: 'f1-5', text: 'Explicar en inglés básico cómo diagnosticar una cámara/servidor caído' }
      ]
    },
    {
      id: 'fase2',
      emoji: '☁️',
      title: 'Fase 2 · AWS Cloud Practitioner',
      sub: 'Meses 3–4 · Servidores, nube y seguridad (sin código)',
      items: [
        { id: 'f2-1', text: 'Completar ruta Cloud Essentials en AWS Skill Builder' },
        { id: 'f2-2', text: 'Crear cuenta AWS Free Tier y poner alerta de presupuesto en $1 USD' },
        { id: 'f2-3', text: 'Práctica en tu PC: lanzar EC2, Security Groups, S3, IAM y CloudWatch' },
        { id: 'f2-4', text: 'Aprobar 3 exámenes simulacro de Cloud Practitioner arriba de 80%' },
        { id: 'f2-5', text: 'Certificación AWS Certified Cloud Practitioner (CLF-C02)' }
      ]
    },
    {
      id: 'fase3',
      emoji: '🤖',
      title: 'Fase 3 · AWS AI Practitioner',
      sub: 'Meses 5–6 · IA aplicada, límites, costos y operación',
      items: [
        { id: 'f3-1', text: 'Diferenciar IA tradicional, Visión Artificial e IA Generativa en AWS' },
        { id: 'f3-2', text: 'Dominar servicios administrados (Bedrock, Rekognition, alertas IA)' },
        { id: 'f3-3', text: 'Entender falsos positivos, seguridad, latencia y costos reales de IA' },
        { id: 'f3-4', text: 'Certificación AWS Certified AI Practitioner (AIF-C01)' },
        { id: 'f3-5', text: 'HITO: Primeras postulaciones remotas (Technical Support / Onboarding)' }
      ]
    },
    {
      id: 'fase4',
      emoji: '🏛️',
      title: 'Fase 4 · Solutions Architect + Portafolio',
      sub: 'Meses 7–9 · Diseñar soluciones y empleo remoto en inglés',
      items: [
        { id: 'f4-1', text: 'Alta disponibilidad, respaldos y arquitectura híbrida (local + nube)' },
        { id: 'f4-2', text: 'Documentar Caso 1 en inglés: Servidor crítico respaldado en AWS' },
        { id: 'f4-3', text: 'Documentar Caso 2 en inglés: Onboarding y videos con IA sin fricción' },
        { id: 'f4-4', text: 'Documentar Caso 3 en inglés: Monitoreo y diagnóstico escalable sin caídas' },
        { id: 'f4-5', text: 'CV internacional ATS + LinkedIn en inglés + simulacros de entrevista' },
        { id: 'f4-6', text: 'Certificación AWS Certified Solutions Architect – Associate' }
      ]
    }
  ];

  // ---------------- DATA: DAILY BLOCKS ----------------
  const DAILY_BLOCKS_DEF = [
    {
      id: 'en_write',
      emoji: '✍️',
      title: 'Inglés · Escritura Activa',
      context: 'En turno · Libreta o App (5–8 frases)',
      minutes: 30,
      xp: 35
    },
    {
      id: 'en_listen',
      emoji: '🎧',
      title: 'Inglés · Oído con Subtítulos EN',
      context: 'En turno · Audífono + 5 frases completas',
      minutes: 30,
      xp: 35
    },
    {
      id: 'tech_block',
      emoji: '🌐',
      title: 'Bloque Técnico (Tu Fase Actual)',
      context: 'En turno · Celular + diagramas en libreta',
      minutes: 45,
      xp: 50
    },
    {
      id: 'en_speak',
      emoji: '🎙️',
      title: 'Inglés · Habla en Voz Alta',
      context: 'Fuera de turno · Lee tus frases + shadowing',
      minutes: 25,
      xp: 45
    }
  ];

  const SHIFT_PRESETS = {
    manana: { en_write: '09:00', en_listen: '11:00', tech_block: '13:00', en_speak: '17:30' },
    tarde:  { en_write: '15:00', en_listen: '17:00', tech_block: '19:30', en_speak: '12:00' },
    noche:  { en_write: '23:30', en_listen: '01:30', tech_block: '03:30', en_speak: '17:00' }
  };

  // ---------------- DATA: ENGLISH PROMPTS & FLASHCARDS ----------------
  const ENGLISH_PROMPTS = [
    {
      q: 'What happened during your work shift today? Write 2 or 3 simple sentences.',
      tip: 'Usa pasado simple: "Today camera 3 lost connection. I reported the issue."'
    },
    {
      q: 'Explain a common problem with the access app or cameras in 2 simple sentences.',
      tip: 'Ejemplo guía: "Some residents do not know how to open the gate with the app."'
    },
    {
      q: 'Why do you want to work remotely in Cloud and AI? Write 2 sentences.',
      tip: 'Empieza con: "I want to work remotely because..."'
    },
    {
      q: 'Imagine a client says: "My internet is slow." What 2 questions do you ask?',
      tip: 'Ejemplo guía: "Did you restart the router? Are other devices slow too?"'
    },
    {
      q: 'Describe one technical thing you learned this week in simple English.',
      tip: 'Empieza con: "This week I learned that DNS helps..."'
    },
    {
      q: 'Write a short message to a supervisor reporting a server or camera outage.',
      tip: 'Ejemplo guía: "Hi team, camera 4 is offline since 10 AM. I checked the connection."'
    }
  ];

  const FLASHCARDS = [
    { tag: 'REDES / SOPORTE', en: 'Bandwidth', ex: '"Low bandwidth causes video latency."', es: 'Ancho de banda', esEx: '"Un ancho de banda bajo provoca retraso en el video."' },
    { tag: 'DIAGNÓSTICO', en: 'Troubleshoot', ex: '"I need to troubleshoot why the server is offline."', es: 'Diagnosticar y resolver fallos', esEx: '"Necesito diagnosticar por qué el servidor está fuera de línea."' },
    { tag: 'INCIDENTES', en: 'Outage', ex: '"There was a network outage for ten minutes."', es: 'Caída / Interrupción del servicio', esEx: '"Hubo una caída de red durante diez minutos."' },
    { tag: 'REDES', en: 'Latency', ex: '"High latency makes the intercom hard to hear."', es: 'Latencia / Retraso', esEx: '"La alta latencia dificulta escuchar el interfón."' },
    { tag: 'NUBE / AWS', en: 'Backup / Failover', ex: '"We need a cloud backup to prevent downtime."', es: 'Respaldo / Conmutación por fallo', esEx: '"Necesitamos respaldo en la nube para evitar caídas."' },
    { tag: 'IA / MONITOREO', en: 'False positive', ex: '"Shadows triggered a false positive alert."', es: 'Falsa alarma (falso positivo)', esEx: '"Las sombras activaron una alerta falsa."' },
    { tag: 'SOPORTE REMOTO', en: 'Root cause', ex: '"Let us find the root cause of the disconnection."', es: 'Causa raíz', esEx: '"Encontremos la causa raíz de la desconexión."' },
    { tag: 'SEGURIDAD / AWS', en: 'Permissions (IAM)', ex: '"The user cannot log in due to missing permissions."', es: 'Permisos de acceso', esEx: '"El usuario no puede entrar por falta de permisos."' }
  ];

  const BADGES = [
    { id: 'first_block', ico: '🎯', name: 'Primer bloque', check: (s) => s.totalBlocksDone >= 1 },
    { id: 'streak_3', ico: '🔥', name: 'Racha 3 días', check: (s) => s.streak >= 3 },
    { id: 'sentences_5', ico: '🗣️', name: 'Rompiendo el 5%', check: (s) => s.sentences.length >= 5 },
    { id: 'week1_done', ico: '🚀', name: 'Arranque listo', check: (s) => isPhaseComplete(s, 'semana1') },
    { id: 'net_done', ico: '🌐', name: 'Redes dominadas', check: (s) => isPhaseComplete(s, 'fase1') },
    { id: 'cloud_ready', ico: '☁️', name: 'Cloud & IA Pro', check: (s) => isPhaseComplete(s, 'fase2') && isPhaseComplete(s, 'fase3') }
  ];

  // ---------------- STATE ----------------
  function todayKey() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function createFreshDaily() {
    const map = {};
    DAILY_BLOCKS_DEF.forEach((b) => {
      map[b.id] = {
        remainingSec: b.minutes * 60,
        done: false
      };
    });
    return map;
  }

  function defaultState() {
    return {
      xp: 0,
      streak: 0,
      lastActiveDay: null,
      totalBlocksDone: 0,
      dayKey: todayKey(),
      daily: createFreshDaily(),
      activeBlockId: null,
      timerRunning: false,
      timerEndTs: null,
      checkedMilestones: {},
      collapsedPhases: { fase2: true, fase3: true, fase4: true },
      sentences: [],
      promptIdx: 0,
      cardIdx: 0,
      preset: 'manana',
      schedule: { ...SHIFT_PRESETS.manana }
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      const merged = { ...defaultState(), ...parsed };
      merged.daily = { ...createFreshDaily(), ...(parsed.daily || {}) };
      merged.schedule = { ...SHIFT_PRESETS.manana, ...(parsed.schedule || {}) };

      // Check day rollover
      const today = todayKey();
      if (merged.dayKey !== today) {
        // Check if streak continues or resets
        if (merged.lastActiveDay) {
          const prev = new Date(merged.lastActiveDay + 'T00:00:00');
          const curr = new Date(today + 'T00:00:00');
          const diffDays = Math.round((curr - prev) / 86400000);
          if (diffDays > 1) {
            merged.streak = 0;
          }
        }
        merged.dayKey = today;
        merged.daily = createFreshDaily();
        merged.activeBlockId = null;
        merged.timerRunning = false;
        merged.timerEndTs = null;
      }

      // If timer was running when tab closed, recalculate remaining time safely
      if (merged.timerRunning && merged.activeBlockId && merged.timerEndTs) {
        const left = Math.max(0, Math.round((merged.timerEndTs - Date.now()) / 1000));
        merged.daily[merged.activeBlockId].remainingSec = left;
        if (left === 0) {
          merged.timerRunning = false;
          merged.timerEndTs = null;
        }
      }
      return merged;
    } catch {
      return defaultState();
    }
  }

  let state = loadState();
  let timerInterval = null;

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota issues
    }
  }

  // ---------------- HELPERS ----------------
  function isPhaseComplete(s, phaseId) {
    const phase = ROADMAP.find((p) => p.id === phaseId);
    if (!phase) return false;
    return phase.items.every((it) => Boolean(s.checkedMilestones[it.id]));
  }

  function getNextMilestone() {
    for (const phase of ROADMAP) {
      for (const item of phase.items) {
        if (!state.checkedMilestones[item.id]) {
          return { phase, item };
        }
      }
    }
    return null;
  }

  function getLevelInfo(xp) {
    if (xp >= 1500) return 'Nivel 5 · Arquitecto Remoto';
    if (xp >= 950)  return 'Nivel 4 · Especialista IA';
    if (xp >= 500)  return 'Nivel 3 · Cloud Builder';
    if (xp >= 200)  return 'Nivel 2 · Explorador de Redes';
    return 'Nivel 1 · Arranque';
  }

  function formatMMSS(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function vibrate(pattern = 22) {
    if (navigator.vibrate) {
      try { navigator.vibrate(pattern); } catch {}
    }
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
  }

  function registerDailyActivity() {
    const today = todayKey();
    if (state.lastActiveDay !== today) {
      if (state.lastActiveDay) {
        const prev = new Date(state.lastActiveDay + 'T00:00:00');
        const curr = new Date(today + 'T00:00:00');
        const diffDays = Math.round((curr - prev) / 86400000);
        state.streak = diffDays === 1 ? state.streak + 1 : 1;
      } else {
        state.streak = 1;
      }
      state.lastActiveDay = today;
    }
  }

  // ---------------- CONFETTI ANIMATION ----------------
  const canvas = document.getElementById('confetti-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let animFrame = null;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  function launchConfetti(count = 55) {
    const colors = ['#10b981', '#38bdf8', '#f59e0b', '#a78bfa', '#f43f5e', '#fde047'];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: canvas.width * (0.25 + Math.random() * 0.5),
        y: canvas.height * 0.35,
        vx: (Math.random() - 0.5) * 11,
        vy: -Math.random() * 10 - 3,
        size: 5 + Math.random() * 5,
        color: colors[Math.floor(Math.random() * colors.length)],
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.3,
        life: 1
      });
    }
    if (!animFrame) stepConfetti();
  }

  function stepConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles = particles.filter((p) => p.life > 0.02);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.32;
      p.rot += p.vrot;
      p.life -= 0.015;
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
      ctx.restore();
    }
    if (particles.length > 0) {
      animFrame = requestAnimationFrame(stepConfetti);
    } else {
      animFrame = null;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  // ---------------- TIMER ENGINE (MANUAL ONLY) ----------------
  function startTimer(blockId) {
    if (state.daily[blockId].done) {
      // Allow restarting if already done
      const def = DAILY_BLOCKS_DEF.find((b) => b.id === blockId);
      state.daily[blockId].done = false;
      state.daily[blockId].remainingSec = def.minutes * 60;
    }

    // If another block was running, pause it first and save its exact second
    if (state.timerRunning && state.activeBlockId && state.activeBlockId !== blockId) {
      pauseTimer(false);
    }

    state.activeBlockId = blockId;
    const rem = state.daily[blockId].remainingSec;
    state.timerRunning = true;
    state.timerEndTs = Date.now() + rem * 1000;
    saveState();
    vibrate(18);
    ensureTimerLoop();
    renderAll();
    showToast('⏱️ Bloque iniciado. Pausa en 1 toque si entra monitoreo.');
  }

  function pauseTimer(notify = true) {
    if (!state.activeBlockId) return;
    if (state.timerRunning && state.timerEndTs) {
      const left = Math.max(0, Math.round((state.timerEndTs - Date.now()) / 1000));
      state.daily[state.activeBlockId].remainingSec = left;
    }
    state.timerRunning = false;
    state.timerEndTs = null;
    clearInterval(timerInterval);
    timerInterval = null;
    saveState();
    vibrate(15);
    renderAll();
    if (notify) showToast('⏸️ En pausa — tu tiempo quedó guardado.');
  }

  function resetActiveTimer() {
    if (!state.activeBlockId) return;
    const def = DAILY_BLOCKS_DEF.find((b) => b.id === state.activeBlockId);
    state.timerRunning = false;
    state.timerEndTs = null;
    state.daily[state.activeBlockId].remainingSec = def.minutes * 60;
    clearInterval(timerInterval);
    timerInterval = null;
    saveState();
    renderAll();
    showToast('↺ Bloque reiniciado');
  }

  function completeBlock(blockId) {
    const def = DAILY_BLOCKS_DEF.find((b) => b.id === blockId);
    const blk = state.daily[blockId];
    if (!def || !blk) return;

    if (state.activeBlockId === blockId) {
      state.timerRunning = false;
      state.timerEndTs = null;
      clearInterval(timerInterval);
      timerInterval = null;
      state.activeBlockId = null;
    }

    if (!blk.done) {
      blk.done = true;
      blk.remainingSec = 0;
      state.xp += def.xp;
      state.totalBlocksDone += 1;
      registerDailyActivity();
      vibrate([30, 40, 60]);
      launchConfetti(60);

      const allDone = DAILY_BLOCKS_DEF.every((b) => state.daily[b.id].done);
      if (allDone) {
        state.xp += 50;
        launchConfetti(110);
        showToast('🏆 ¡Día 100% completado! +50 XP extra y racha arriba');
      } else {
        showToast(`🔥 ¡${def.title} completado! +${def.xp} XP`);
      }
    } else {
      blk.done = false;
      blk.remainingSec = def.minutes * 60;
      showToast('Bloque reabierto');
    }

    saveState();
    renderAll();
  }

  function ensureTimerLoop() {
    clearInterval(timerInterval);
    if (!state.timerRunning || !state.activeBlockId || !state.timerEndTs) return;
    timerInterval = setInterval(() => {
      const left = Math.max(0, Math.round((state.timerEndTs - Date.now()) / 1000));
      state.daily[state.activeBlockId].remainingSec = left;
      updateTimerDisplayOnly();
      if (left <= 0) {
        completeBlock(state.activeBlockId);
      }
    }, 500);
  }

  function updateTimerDisplayOnly() {
    if (!state.activeBlockId) return;
    const def = DAILY_BLOCKS_DEF.find((b) => b.id === state.activeBlockId);
    const rem = state.daily[state.activeBlockId].remainingSec;
    document.getElementById('timer-display').textContent = formatMMSS(rem);
    const pct = Math.min(100, Math.max(0, ((def.minutes * 60 - rem) / (def.minutes * 60)) * 100));
    document.getElementById('timer-progress-fill').style.width = `${pct}%`;

    const pill = document.querySelector(`[data-block-time="${state.activeBlockId}"]`);
    if (pill) pill.textContent = formatMMSS(rem);
  }

  // ---------------- RENDERING ----------------
  function renderTopBar() {
    document.getElementById('streak-count').textContent = state.streak;
    document.getElementById('xp-count').textContent = state.xp;
    document.getElementById('level-label').textContent = getLevelInfo(state.xp);
  }

  function renderTimerBanner() {
    const card = document.getElementById('active-timer-card');
    if (!state.activeBlockId) {
      card.classList.add('hidden');
      card.classList.remove('is-running');
      return;
    }

    const def = DAILY_BLOCKS_DEF.find((b) => b.id === state.activeBlockId);
    const rem = state.daily[state.activeBlockId].remainingSec;
    card.classList.remove('hidden');
    card.classList.toggle('is-running', state.timerRunning);

    document.getElementById('timer-state-text').textContent = state.timerRunning
      ? 'EN CURSO · ENFOQUE ACTIVO'
      : 'EN PAUSA · LISTO CUANDO TÚ DIGAS';
    document.getElementById('timer-block-name').textContent = `${def.emoji} ${def.title}`;
    document.getElementById('timer-toggle-btn').textContent = state.timerRunning ? '⏸ Pausar' : '▶ Reanudar';
    updateTimerDisplayOnly();
    void rem;
  }

  function renderHoy() {
    // Date label
    const now = new Date();
    const dateStr = now.toLocaleDateString('es-MX', { weekday: 'long', day: 'numeric', month: 'short' });
    document.getElementById('today-date-label').textContent = dateStr.charAt(0).toUpperCase() + dateStr.slice(1);

    // Daily stats
    let doneCount = 0;
    let studiedSec = 0;
    DAILY_BLOCKS_DEF.forEach((b) => {
      const st = state.daily[b.id];
      const total = b.minutes * 60;
      if (st.done) {
        doneCount += 1;
        studiedSec += total;
      } else {
        studiedSec += Math.max(0, total - st.remainingSec);
      }
    });

    const dailyPct = Math.round((doneCount / DAILY_BLOCKS_DEF.length) * 100);
    document.getElementById('today-blocks-done').textContent = `${doneCount}/${DAILY_BLOCKS_DEF.length}`;
    document.getElementById('today-minutes').textContent = `${Math.round(studiedSec / 60)}m`;
    document.getElementById('daily-pct-label').textContent = `${dailyPct}%`;

    const circ = 263.89;
    document.getElementById('daily-ring-fill').style.strokeDashoffset = String(circ - (circ * dailyPct) / 100);

    const heroHeadline = document.getElementById('hero-headline');
    if (doneCount === 0) heroHeadline.textContent = 'Tu reloj solo corre cuando tú decides';
    else if (doneCount < 4) heroHeadline.textContent = `¡Vas muy bien! Te faltan ${4 - doneCount} bloques hoy`;
    else heroHeadline.textContent = '¡Día conquistado! Mañana seguimos sumando';

    // Roadmap stats
    const totalMilestones = ROADMAP.reduce((a, p) => a + p.items.length, 0);
    const doneMilestones = Object.values(state.checkedMilestones).filter(Boolean).length;
    const mapPct = totalMilestones ? Math.round((doneMilestones / totalMilestones) * 100) : 0;
    document.getElementById('roadmap-pct-mini').textContent = `${mapPct}%`;

    // Next step highlight
    const next = getNextMilestone();
    const nextCard = document.getElementById('next-step-card');
    if (next) {
      nextCard.style.display = 'block';
      document.getElementById('next-step-phase').textContent = `${next.phase.emoji} ${next.phase.title}`;
      document.getElementById('next-step-title').textContent = next.item.text;
      document.getElementById('next-step-complete-btn').dataset.milestoneId = next.item.id;
    } else {
      document.getElementById('next-step-phase').textContent = '🏆 ¡Mapa Completo!';
      document.getElementById('next-step-title').textContent = 'Completaste todos los hitos oficiales de tu ruta.';
      document.getElementById('next-step-complete-btn').style.display = 'none';
    }

    // Daily blocks list
    const listEl = document.getElementById('daily-blocks-list');
    listEl.innerHTML = '';
    DAILY_BLOCKS_DEF.forEach((b) => {
      const st = state.daily[b.id];
      const isThisActive = state.activeBlockId === b.id;
      const isThisRunning = isThisActive && state.timerRunning;

      let dynamicSubtitle = b.context;
      if (b.id === 'tech_block' && next) {
        dynamicSubtitle = `Hoy toca: ${next.phase.title}`;
      }

      const card = document.createElement('div');
      card.className = `block-card ${st.done ? 'is-done' : ''} ${isThisActive ? 'is-active' : ''}`;
      card.innerHTML = `
        <div class="block-top">
          <div class="block-left">
            <button class="check-circle ${st.done ? 'checked' : ''}" data-complete-block="${b.id}" aria-label="Completar ${b.title}">✓</button>
            <div>
              <h4 class="block-title">${b.emoji} ${b.title}</h4>
              <p class="block-meta">${dynamicSubtitle}</p>
            </div>
          </div>
        </div>
        <div class="block-bottom">
          <span class="block-time-pill" data-block-time="${b.id}">
            ${st.done ? '✓ Completado' : formatMMSS(st.remainingSec)}
          </span>
          <button class="btn ${isThisRunning ? 'btn-soft' : 'btn-primary'} btn-sm" data-timer-action="${b.id}">
            ${st.done ? '↺ Repetir' : isThisRunning ? '⏸ Pausar' : (st.remainingSec < b.minutes * 60 ? '▶ Reanudar' : '▶ Iniciar')}
          </button>
        </div>
      `;
      listEl.appendChild(card);
    });

    // Badges
    const badgesEl = document.getElementById('badges-grid');
    badgesEl.innerHTML = '';
    let unlockedCount = 0;
    BADGES.forEach((bg) => {
      const unlocked = bg.check(state);
      if (unlocked) unlockedCount += 1;
      const div = document.createElement('div');
      div.className = `badge-item ${unlocked ? 'unlocked' : ''}`;
      div.innerHTML = `<span class="badge-ico">${bg.ico}</span><span class="badge-name">${bg.name}</span>`;
      badgesEl.appendChild(div);
    });
    document.getElementById('badges-count-label').textContent = `${unlockedCount}/${BADGES.length}`;
  }

  function renderMapa() {
    const total = ROADMAP.reduce((a, p) => a + p.items.length, 0);
    const done = Object.values(state.checkedMilestones).filter(Boolean).length;
    const pct = total ? Math.round((done / total) * 100) : 0;

    document.getElementById('map-total-pct').textContent = `${pct}%`;
    document.getElementById('map-total-bar').style.width = `${pct}%`;
    document.getElementById('map-total-counts').textContent = `${done} de ${total} hitos completados`;

    const container = document.getElementById('roadmap-container');
    container.innerHTML = '';

    ROADMAP.forEach((phase) => {
      const pDone = phase.items.filter((i) => state.checkedMilestones[i.id]).length;
      const collapsed = Boolean(state.collapsedPhases[phase.id]);
      const card = document.createElement('div');
      card.className = `phase-card ${collapsed ? 'collapsed' : ''}`;

      const itemsHtml = phase.items
        .map((it) => {
          const isDone = Boolean(state.checkedMilestones[it.id]);
          return `
            <div class="milestone-row ${isDone ? 'done' : ''}" data-toggle-milestone="${it.id}">
              <span class="check-circle ${isDone ? 'checked' : ''}">✓</span>
              <span class="milestone-text">${it.text}</span>
            </div>
          `;
        })
        .join('');

      card.innerHTML = `
        <button class="phase-header" data-toggle-phase="${phase.id}">
          <div class="phase-header-left">
            <span class="phase-emoji">${phase.emoji}</span>
            <div>
              <h3 class="phase-title">${phase.title}</h3>
              <p class="phase-sub">${phase.sub}</p>
            </div>
          </div>
          <span class="chip ${pDone === phase.items.length ? 'chip-emerald' : 'chip-blue'}">${pDone}/${phase.items.length}</span>
        </button>
        <div class="phase-body">${itemsHtml}</div>
      `;
      container.appendChild(card);
    });
  }

  function renderIngles() {
    const prompt = ENGLISH_PROMPTS[state.promptIdx % ENGLISH_PROMPTS.length];
    document.getElementById('daily-english-prompt').textContent = prompt.q;
    document.getElementById('daily-english-tip').textContent = prompt.tip;

    // Saved sentences
    const list = document.getElementById('sentences-list');
    document.getElementById('sentences-count').textContent = `${state.sentences.length} guardadas`;
    list.innerHTML = '';

    if (state.sentences.length === 0) {
      list.innerHTML = `<div class="card"><p class="muted-sm">Aún no guardas frases. Escribe tu primera frase arriba para leerla en voz alta al salir de turno.</p></div>`;
    } else {
      state.sentences.slice(0, 15).forEach((s) => {
        const row = document.createElement('div');
        row.className = 'sentence-item';
        row.innerHTML = `
          <div>
            <p class="sentence-text"></p>
            <p class="sentence-date">${s.date}</p>
          </div>
          <div class="sentence-btns">
            <button class="icon-btn" data-speak-text="${encodeURIComponent(s.text)}" title="Escuchar">🔊</button>
            <button class="icon-btn" data-del-sentence="${s.id}" title="Eliminar">🗑</button>
          </div>
        `;
        row.querySelector('.sentence-text').textContent = s.text;
        list.appendChild(row);
      });
    }

    // Flashcard
    const fc = FLASHCARDS[state.cardIdx % FLASHCARDS.length];
    document.getElementById('fc-tag').textContent = fc.tag;
    document.getElementById('fc-en').textContent = fc.en;
    document.getElementById('fc-ex').textContent = fc.ex;
    document.getElementById('fc-es').textContent = fc.es;
    document.getElementById('fc-es-ex').textContent = fc.esEx;
  }

  function buildGoogleCalendarLink(blockDef, hhmm) {
    const [hh, mm] = hhmm.split(':').map(Number);
    const start = new Date();
    start.setHours(hh, mm, 0, 0);
    if (start < new Date()) start.setDate(start.getDate() + 1);
    const end = new Date(start.getTime() + blockDef.minutes * 60000);

    const fmt = (d) =>
      `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}T${String(d.getHours()).padStart(2, '0')}${String(d.getMinutes()).padStart(2, '0')}00`;

    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: `${blockDef.emoji} ${blockDef.title} (Ruta Pro)`,
      details: `${blockDef.context}. Abre tu app Ruta Pro y toca Iniciar solo cuando ya estés sentado.`,
      dates: `${fmt(start)}/${fmt(end)}`,
      recur: 'RRULE:FREQ=WEEKLY;BYDAY=MO,TU,WE,TH,FR'
    });
    return `https://calendar.google.com/calendar/render?${params.toString()}`;
  }

  function renderAvisos() {
    document.querySelectorAll('.preset-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.preset === state.preset);
    });

    const wrap = document.getElementById('schedule-editors');
    wrap.innerHTML = '';
    DAILY_BLOCKS_DEF.forEach((b) => {
      const val = state.schedule[b.id] || '09:00';
      const row = document.createElement('div');
      row.className = 'schedule-row';
      row.innerHTML = `
        <div>
          <label for="time-${b.id}">${b.emoji} ${b.title}</label>
          <small>${b.minutes} min · Lunes a Viernes</small>
        </div>
        <div class="schedule-right">
          <input class="time-input" type="time" id="time-${b.id}" data-sched-id="${b.id}" value="${val}" />
          <a class="gcal-mini-btn" href="${buildGoogleCalendarLink(b, val)}" target="_blank" rel="noopener">+ GCal</a>
        </div>
      `;
      wrap.appendChild(row);
    });
  }

  function renderAll() {
    renderTopBar();
    renderTimerBanner();
    renderHoy();
    renderMapa();
    renderIngles();
    renderAvisos();
  }

  // ---------------- ICS GENERATOR ----------------
  function downloadICS() {
    const now = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    const stamp = `${now.getUTCFullYear()}${pad(now.getUTCMonth() + 1)}${pad(now.getUTCDate())}T${pad(now.getUTCHours())}${pad(now.getUTCMinutes())}${pad(now.getUTCSeconds())}Z`;

    const events = DAILY_BLOCKS_DEF.map((b) => {
      const [hh, mm] = (state.schedule[b.id] || '09:00').split(':').map(Number);
      const start = new Date();
      start.setHours(hh, mm, 0, 0);
      if (start < now) start.setDate(start.getDate() + 1);
      const end = new Date(start.getTime() + b.minutes * 60000);

      const fmtLocal = (d) =>
        `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;

      return [
        'BEGIN:VEVENT',
        `UID:rutapro-${b.id}-${Date.now()}@rutapro.local`,
        `DTSTAMP:${stamp}`,
        `DTSTART:${fmtLocal(start)}`,
        `DTEND:${fmtLocal(end)}`,
        'RRULE:FREQ=WEEKLY;BYDAY=MO,TU,WE,TH,FR',
        `SUMMARY:${b.emoji} ${b.title} (Ruta Pro)`,
        `DESCRIPTION:${b.context}. Recuerda: el reloj solo arranca cuando tu tocas Iniciar en la app.`,
        'BEGIN:VALARM',
        'TRIGGER:-PT5M',
        'ACTION:DISPLAY',
        `DESCRIPTION:Listo tu bloque: ${b.title}`,
        'END:VALARM',
        'END:VEVENT'
      ].join('\r\n');
    }).join('\r\n');

    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Ruta Pro//Estudio Cloud IA Ingles//ES',
      'CALSCALE:GREGORIAN',
      events,
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'recordatorios-ruta-pro.ics';
    a.click();
    URL.revokeObjectURL(url);
    vibrate(25);
    showToast('📅 Archivo .ics descargado — ábrelo para agregarlo a Google Calendar');
  }

  // ---------------- SPEECH (ENGLISH PRONUNCIATION) ----------------
  function speakEnglish(text) {
    if (!text || !text.trim()) return showToast('Escribe una frase primero');
    if (!('speechSynthesis' in window)) return showToast('Tu navegador no soporta audio de voz');
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text.trim());
    u.lang = 'en-US';
    u.rate = 0.9;
    window.speechSynthesis.speak(u);
  }

  // ---------------- MILESTONE TOGGLE ----------------
  function toggleMilestone(id) {
    const wasDone = Boolean(state.checkedMilestones[id]);
    state.checkedMilestones[id] = !wasDone;
    if (!wasDone) {
      state.xp += 35;
      registerDailyActivity();
      vibrate([20, 35]);
      launchConfetti(45);
      showToast('🎉 ¡Hito palomeado! +35 XP');
    } else {
      showToast('Hito desmarcado');
    }
    saveState();
    renderAll();
  }

  // ---------------- NAVIGATION ----------------
  function switchTab(tabId) {
    document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
    document.getElementById(`view-${tabId}`).classList.add('active');
    document.querySelectorAll('.nav-item').forEach((n) => {
      n.classList.toggle('active', n.dataset.tab === tabId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ---------------- EVENT LISTENERS ----------------
  document.querySelectorAll('.nav-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      vibrate(10);
      switchTab(btn.dataset.tab);
    });
  });

  document.addEventListener('click', (e) => {
    const goto = e.target.closest('[data-goto]');
    if (goto) {
      switchTab(goto.dataset.goto);
      return;
    }

    const timerBtn = e.target.closest('[data-timer-action]');
    if (timerBtn) {
      const id = timerBtn.dataset.timerAction;
      if (state.activeBlockId === id && state.timerRunning) pauseTimer(true);
      else startTimer(id);
      return;
    }

    const compBlock = e.target.closest('[data-complete-block]');
    if (compBlock) {
      completeBlock(compBlock.dataset.completeBlock);
      return;
    }

    const togglePhase = e.target.closest('[data-toggle-phase]');
    if (togglePhase) {
      const pid = togglePhase.dataset.togglePhase;
      state.collapsedPhases[pid] = !state.collapsedPhases[pid];
      saveState();
      renderMapa();
      return;
    }

    const toggleMs = e.target.closest('[data-toggle-milestone]');
    if (toggleMs) {
      toggleMilestone(toggleMs.dataset.toggleMilestone);
      return;
    }

    const speakBtn = e.target.closest('[data-speak-text]');
    if (speakBtn) {
      speakEnglish(decodeURIComponent(speakBtn.dataset.speakText));
      return;
    }

    const delBtn = e.target.closest('[data-del-sentence]');
    if (delBtn) {
      const sid = delBtn.dataset.delSentence;
      state.sentences = state.sentences.filter((s) => s.id !== sid);
      saveState();
      renderIngles();
      showToast('Frase eliminada');
      return;
    }

    const presetBtn = e.target.closest('[data-preset]');
    if (presetBtn) {
      const p = presetBtn.dataset.preset;
      state.preset = p;
      state.schedule = { ...SHIFT_PRESETS[p] };
      saveState();
      renderAvisos();
      vibrate(12);
      showToast('Horarios ajustados al turno');
    }
  });

  // Active Timer Banner Controls
  document.getElementById('timer-toggle-btn').addEventListener('click', () => {
    if (state.timerRunning) pauseTimer(true);
    else if (state.activeBlockId) startTimer(state.activeBlockId);
  });
  document.getElementById('timer-reset-btn').addEventListener('click', resetActiveTimer);
  document.getElementById('timer-done-btn').addEventListener('click', () => {
    if (state.activeBlockId) completeBlock(state.activeBlockId);
  });
  document.getElementById('timer-close-btn').addEventListener('click', () => {
    if (state.timerRunning) pauseTimer(false);
    state.activeBlockId = null;
    saveState();
    renderAll();
  });

  // Next step quick complete
  document.getElementById('next-step-complete-btn').addEventListener('click', (e) => {
    const id = e.currentTarget.dataset.milestoneId;
    if (id) toggleMilestone(id);
  });

  // English tab controls
  document.getElementById('new-prompt-btn').addEventListener('click', () => {
    state.promptIdx = (state.promptIdx + 1) % ENGLISH_PROMPTS.length;
    saveState();
    renderIngles();
  });

  document.getElementById('save-sentence-btn').addEventListener('click', () => {
    const input = document.getElementById('english-input');
    const txt = input.value.trim();
    if (!txt) return showToast('Escribe al menos una frase en inglés');
    state.sentences.unshift({
      id: String(Date.now()),
      text: txt,
      date: new Date().toLocaleDateString('es-MX', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })
    });
    state.xp += 15;
    registerDailyActivity();
    input.value = '';
    vibrate(25);
    launchConfetti(30);
    saveState();
    renderAll();
    showToast('🗣️ ¡Frase guardada! +15 XP (léela en voz alta al salir)');
  });

  document.getElementById('speak-draft-btn').addEventListener('click', () => {
    speakEnglish(document.getElementById('english-input').value);
  });

  const flashcardEl = document.getElementById('flashcard');
  flashcardEl.addEventListener('click', (e) => {
    if (e.target.closest('#fc-speak-btn')) return;
    flashcardEl.classList.toggle('flipped');
    vibrate(10);
  });
  document.getElementById('fc-speak-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    const fc = FLASHCARDS[state.cardIdx % FLASHCARDS.length];
    speakEnglish(`${fc.en}. ${fc.ex.replace(/"/g, '')}`);
  });
  document.getElementById('next-card-btn').addEventListener('click', () => {
    flashcardEl.classList.remove('flipped');
    state.cardIdx = (state.cardIdx + 1) % FLASHCARDS.length;
    saveState();
    renderIngles();
  });

  // Schedule time input change
  document.getElementById('schedule-editors').addEventListener('change', (e) => {
    const input = e.target.closest('[data-sched-id]');
    if (!input) return;
    state.schedule[input.dataset.schedId] = input.value;
    saveState();
    renderAvisos();
  });

  document.getElementById('download-ics-btn').addEventListener('click', downloadICS);

  // Backup / Restore
  document.getElementById('export-backup-btn').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `respaldo-ruta-pro-${todayKey()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('💾 Respaldo guardado');
  });

  document.getElementById('import-backup-input').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result);
        state = { ...defaultState(), ...data };
        saveState();
        renderAll();
        launchConfetti(40);
        showToast('✅ Respaldo restaurado correctamente');
      } catch {
        showToast('❌ Archivo de respaldo inválido');
      }
    };
    reader.readAsText(file);
  });

  // Register Service Worker for offline + installable PWA
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  // Boot
  ensureTimerLoop();
  renderAll();
})();
