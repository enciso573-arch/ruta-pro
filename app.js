(() => {
  'use strict';

  const STORAGE_KEY = 'pulso_ruta_state_v4';

  // ---------------- CUSTOM ORGANIC SVG ICONS (ZERO EMOJIS) ----------------
  const ICONS = {
    start: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19 19 5M11 5h8v8"/></svg>`,
    network: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="5" rx="1.2"/><rect x="3" y="16" width="6" height="5" rx="1.2"/><rect x="15" y="16" width="6" height="5" rx="1.2"/><path d="M12 8v4M6 16v-2a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v2"/></svg>`,
    cloud: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 19h11a4.5 4.5 0 0 0 .9-8.9A6 6 0 0 0 6.8 8.3 4 4 0 0 0 6.5 19z"/></svg>`,
    ai: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="7" width="10" height="10" rx="2.5"/><path d="M9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4"/></svg>`,
    arch: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 3 3 8 12 13 21 8 12 3"/><path d="m3 13 9 5 9-5M3 17.5 12 22l9-4.5"/></svg>`,
    write: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>`,
    audio: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 14v3a2 2 0 0 0 2 2h1v-7H5a2 2 0 0 0-2 2zM21 14v3a2 2 0 0 1-2 2h-1v-7h1a2 2 0 0 1 2 2z"/><path d="M4 12a8 8 0 0 1 16 0"/></svg>`,
    voice: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M8 21h8"/></svg>`,
    exercise: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h4l2.5-6 4 12 2.5-6H21"/></svg>`,
    play: `<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="7 5 19 12 7 19 7 5"/></svg>`,
    pause: `<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1.2"/><rect x="14" y="5" width="4" height="14" rx="1.2"/></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`,
    speaker: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/></svg>`,
    trash: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/></svg>`
  };

  // ---------------- ROADMAP ----------------
  const ROADMAP = [
    {
      id: 'semana1',
      icon: 'start',
      title: 'Arranque · Semana 1',
      sub: 'Preparar tus herramientas sin costo',
      items: [
        { id: 's1-1', text: 'Dividir tu libreta en 2 mitades', note: 'Mitad 1 para tus frases diarias en inglés. Mitad 2 para diagramas de redes y AWS.' },
        { id: 's1-2', text: 'Hacer el examen gratis en EF SET', note: 'Entra a efset.org (50 min) y anota tu nivel exacto en la primera hoja.' },
        { id: 's1-3', text: 'Cambiar tu celular y tu PC personal a inglés', note: 'Inmersión pasiva desde hoy: menús, errores y búsquedas en inglés.' },
        { id: 's1-4', text: 'Crear cuenta gratis en Cisco Skills for All', note: 'Regístrate en netacad.com y abre el curso Networking Basics.' },
        { id: 's1-5', text: 'Crear cuenta gratis en AWS Skill Builder', note: 'Déjala lista en skillbuilder.aws para iniciar al terminar Redes.' },
        { id: 's1-6', text: 'Escribir tus primeras 5 frases en inglés y leerlas en voz alta', note: 'Usa la pestaña Inglés sin traductor y léelas al salir de turno.' }
      ]
    },
    {
      id: 'fase1',
      icon: 'network',
      title: 'Fase 1 · Redes y Diagnóstico',
      sub: 'Meses 1–2 · Saber por qué se desconecta todo',
      items: [
        { id: 'f1-1', text: 'Completar Módulos 1 y 2: IPv4, routers y switches', note: 'Dibuja en tu libreta cómo viaja el dato desde una cámara hasta un servidor.' },
        { id: 'f1-2', text: 'Dominar DNS, puertos, NAT y reglas de Firewall', note: 'Entiende qué bloquea una conexión y cómo identificar un puerto cerrado.' },
        { id: 'f1-3', text: 'Dominar VPN, latencia, ancho de banda y pérdida de paquetes', note: 'Base clave para diagnosticar fallas en sitios remotos y video.' },
        { id: 'f1-4', text: 'Terminar Cisco Networking Basics y obtener insignia', note: 'Completa el examen final dentro de la plataforma gratuita de Cisco.' },
        { id: 'f1-5', text: 'Explicar en inglés básico cómo diagnosticar un fallo de conexión', note: 'Practica 4 pasos en voz alta: revisar red local, router, VPN y servidor.' }
      ]
    },
    {
      id: 'fase2',
      icon: 'cloud',
      title: 'Fase 2 · AWS Cloud Practitioner',
      sub: 'Meses 3–4 · Servidores, nube y seguridad sin código',
      items: [
        { id: 'f2-1', text: 'Completar la ruta Cloud Essentials en AWS Skill Builder', note: 'Aprende los servicios principales de Amazon Web Services desde cero.' },
        { id: 'f2-2', text: 'Crear cuenta AWS Free Tier y alerta de presupuesto en $1 USD', note: 'Hazlo en tu PC personal en casa para practicar sin cobros sorpresa.' },
        { id: 'f2-3', text: 'Práctica visual: EC2, Security Groups, S3, IAM y CloudWatch', note: 'Lanza un servidor en consola visual, configura permisos y monitorea su estado.' },
        { id: 'f2-4', text: 'Aprobar 3 simulacros de Cloud Practitioner arriba de 80%', note: 'Haz los simulacros en inglés para acostumbrarte a las preguntas reales.' },
        { id: 'f2-5', text: 'Certificación AWS Certified Cloud Practitioner (CLF-C02)', note: 'Tu primera credencial global reconocida en trabajo remoto.' }
      ]
    },
    {
      id: 'fase3',
      icon: 'ai',
      title: 'Fase 3 · AWS AI Practitioner',
      sub: 'Meses 5–6 · IA aplicada, límites y operación',
      items: [
        { id: 'f3-1', text: 'Diferenciar IA tradicional, Visión Artificial e IA Generativa', note: 'Entiende qué tipo de IA resuelve cada necesidad real.' },
        { id: 'f3-2', text: 'Dominar servicios de IA administrados en AWS (Bedrock y Rekognition)', note: 'Cómo conectar y operar IA lista para usar sin programar modelos.' },
        { id: 'f3-3', text: 'Dominar falsos positivos, seguridad, latencia y costos de IA', note: 'Criterio técnico para explicar hasta dónde llega la IA y cómo optimizarla.' },
        { id: 'f3-4', text: 'Certificación AWS Certified AI Practitioner (AIF-C01)', note: 'Diferenciador clave frente a perfiles técnicos tradicionales.' },
        { id: 'f3-5', text: 'Iniciar postulaciones remotas (Technical Support / Onboarding)', note: 'Con Inglés B1+/B2 + Redes + Cloud + IA ya tienes perfil competitivo.' }
      ]
    },
    {
      id: 'fase4',
      icon: 'arch',
      title: 'Fase 4 · Solutions Architect + Portafolio',
      sub: 'Meses 7–9 · Arquitecturas resilientes y empleo remoto',
      items: [
        { id: 'f4-1', text: 'Alta disponibilidad, respaldos y arquitectura híbrida local-nube', note: 'Cómo lograr que un sistema crítico no se caiga si falla un servidor.' },
        { id: 'f4-2', text: 'Documentar Caso 1 en inglés: Servidor crítico respaldado en AWS', note: 'Diagrama visual, problema, solución diseñada y monitoreo.' },
        { id: 'f4-3', text: 'Documentar Caso 2 en inglés: Onboarding y videos con IA', note: 'Caso práctico de adopción de tecnología sin fricción para usuarios.' },
        { id: 'f4-4', text: 'Documentar Caso 3 en inglés: Monitoreo y diagnóstico escalable', note: 'Cómo detectar fallos antes de que afecten al cliente al crecer sitios.' },
        { id: 'f4-5', text: 'CV internacional ATS + LinkedIn en inglés + entrevistas simuladas', note: 'Enfocado en Technical Support, Implementation y Cloud/AI Solutions.' },
        { id: 'f4-6', text: 'Certificación AWS Certified Solutions Architect – Associate', note: 'Tu nivel más alto en diseño de soluciones en la nube.' }
      ]
    }
  ];

  const ALL_STEPS = [];
  ROADMAP.forEach((phase) => {
    phase.items.forEach((item) => {
      ALL_STEPS.push({ ...item, phaseId: phase.id, phaseTitle: phase.title, phaseIcon: phase.icon });
    });
  });

  const STUDY_BLOCKS_DEF = [
    { id: 'en_write', icon: 'write', title: 'Inglés · Escritura activa', context: 'En turno · 5 a 8 frases propias', minutes: 30, kind: 'study' },
    { id: 'en_listen', icon: 'audio', title: 'Inglés · Oído con subtítulos EN', context: 'En turno · audífono + 5 frases', minutes: 30, kind: 'study' },
    { id: 'tech_block', icon: 'network', title: 'Estudio técnico del paso actual', context: 'En turno · celular y libreta', minutes: 45, kind: 'study' },
    { id: 'en_speak', icon: 'voice', title: 'Inglés · Habla en voz alta', context: 'Fuera de turno · lee tus frases + shadowing', minutes: 25, kind: 'study' }
  ];

  const EXERCISE_BLOCK_DEF = {
    id: 'exercise',
    icon: 'exercise',
    title: 'Movimiento · Ejercicio',
    context: 'Suma a tu bienestar diario y curva semanal',
    minutes: 30,
    kind: 'exercise'
  };

  const SHIFT_PRESETS = {
    manana: { en_write: '09:00', en_listen: '11:00', tech_block: '13:00', en_speak: '17:30' },
    tarde:  { en_write: '15:00', en_listen: '17:00', tech_block: '19:30', en_speak: '12:00' },
    noche:  { en_write: '23:30', en_listen: '01:30', tech_block: '03:30', en_speak: '17:00' }
  };

  const ENGLISH_PROMPTS = [
    { q: 'What happened during your shift today? Write 2 or 3 simple sentences.', tip: 'Ejemplo: "Today camera 3 lost connection for five minutes. I reported the issue."' },
    { q: 'Describe one common problem with the access app or cameras in simple English.', tip: 'Ejemplo: "Some users do not know how to open the gate using the app."' },
    { q: 'Why do you want to work remotely in Cloud and AI? Write 2 sentences.', tip: 'Empieza con: "I want to work remotely because..."' },
    { q: 'A client says "the connection is very slow." Write 2 questions you would ask.', tip: 'Ejemplo: "Did you restart the router? Is the issue happening on all devices?"' },
    { q: 'Explain one technical concept you studied this week in 2 short sentences.', tip: 'Empieza con: "This week I learned that..."' },
    { q: 'Write a short update to a team reporting that a server is back online.', tip: 'Ejemplo: "Hi team, the server is back online now. All cameras are connected."' }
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

  // ---------------- DATE & HISTORY HELPERS ----------------
  function dateKeyFrom(d) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function todayKey() {
    return dateKeyFrom(new Date());
  }

  function offsetDateKey(daysAgo) {
    const d = new Date();
    d.setDate(d.getDate() - daysAgo);
    return dateKeyFrom(d);
  }

  function activeBlocksDefs(s) {
    return s.exerciseEnabled ? [...STUDY_BLOCKS_DEF, EXERCISE_BLOCK_DEF] : [...STUDY_BLOCKS_DEF];
  }

  function freshDaily() {
    const map = {};
    [...STUDY_BLOCKS_DEF, EXERCISE_BLOCK_DEF].forEach((b) => {
      map[b.id] = { remainingSec: b.minutes * 60, done: false, loggedMin: 0 };
    });
    return map;
  }

  function defaultState() {
    const today = todayKey();
    return {
      startDate: today,
      weeklyGoalMin: 480, // 8 hrs/semana = base 9 meses
      exerciseEnabled: false,
      streak: 0,
      lastActiveDay: null,
      dayKey: today,
      daily: freshDaily(),
      history: {}, // { 'YYYY-MM-DD': { studyMin: 0, exerciseMin: 0, stepsDone: 0 } }
      selectedDayKey: today,
      timerTarget: 'step',
      stepDurationMin: 30,
      stepRemainingSec: 30 * 60,
      stepLoggedSecToday: 0,
      timerRunning: false,
      timerEndTs: null,
      timerStartedRemSec: 30 * 60,
      checkedMilestones: {},
      collapsedPhases: { fase2: true, fase3: true, fase4: true },
      sentences: [],
      promptIdx: 0,
      cardIdx: 0,
      preset: 'manana',
      schedule: { ...SHIFT_PRESETS.manana }
    };
  }

  function getTargetTotalSec(s) {
    if (s.timerTarget === 'step') return s.stepDurationMin * 60;
    const def = [...STUDY_BLOCKS_DEF, EXERCISE_BLOCK_DEF].find((b) => b.id === s.timerTarget);
    return (def ? def.minutes : 30) * 60;
  }

  function getTargetRemaining(s) {
    if (s.timerTarget === 'step') return s.stepRemainingSec;
    return s.daily[s.timerTarget]?.remainingSec ?? 1800;
  }

  function setTargetRemaining(s, sec) {
    if (s.timerTarget === 'step') s.stepRemainingSec = sec;
    else if (s.daily[s.timerTarget]) s.daily[s.timerTarget].remainingSec = sec;
  }

  function ensureDayEntry(s, key) {
    if (!s.history[key]) {
      s.history[key] = { studyMin: 0, exerciseMin: 0, stepsDone: 0 };
    }
    return s.history[key];
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('ruta_pro_state_v2') || localStorage.getItem('ruta_pro_state_v1');
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      const merged = { ...defaultState(), ...parsed };
      merged.daily = { ...freshDaily(), ...(parsed.daily || {}) };
      merged.schedule = { ...SHIFT_PRESETS.manana, ...(parsed.schedule || {}) };
      merged.history = parsed.history || {};
      merged.selectedDayKey = todayKey();

      const today = todayKey();
      if (merged.dayKey !== today) {
        if (merged.lastActiveDay) {
          const diff = Math.round((new Date(today + 'T00:00:00') - new Date(merged.lastActiveDay + 'T00:00:00')) / 86400000);
          if (diff > 1) merged.streak = 0;
        }
        merged.dayKey = today;
        merged.daily = freshDaily();
        merged.stepLoggedSecToday = 0;
        merged.timerRunning = false;
        merged.timerEndTs = null;
      }

      if (merged.timerRunning && merged.timerEndTs) {
        const left = Math.max(0, Math.round((merged.timerEndTs - Date.now()) / 1000));
        setTargetRemaining(merged, left);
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
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
  }

  function getNextStepInfo() {
    for (let i = 0; i < ALL_STEPS.length; i++) {
      if (!state.checkedMilestones[ALL_STEPS[i].id]) {
        return { step: ALL_STEPS[i], index: i + 1, total: ALL_STEPS.length };
      }
    }
    return null;
  }

  function formatMMSS(sec) {
    const s = Math.max(0, Math.floor(sec));
    return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  }

  function vibrate(p = 18) {
    if (navigator.vibrate) { try { navigator.vibrate(p); } catch {} }
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2500);
  }

  function registerDailyActivity() {
    const today = todayKey();
    if (state.lastActiveDay !== today) {
      if (state.lastActiveDay) {
        const diff = Math.round((new Date(today + 'T00:00:00') - new Date(state.lastActiveDay + 'T00:00:00')) / 86400000);
        state.streak = diff === 1 ? state.streak + 1 : 1;
      } else {
        state.streak = 1;
      }
      state.lastActiveDay = today;
    }
  }

  function addMinutesToHistory(kind, mins) {
    if (mins <= 0) return;
    const entry = ensureDayEntry(state, todayKey());
    if (kind === 'exercise') entry.exerciseMin += mins;
    else entry.studyMin += mins;
    registerDailyActivity();
  }

  // ---------------- LIVE PROJECTION & MOMENTUM ENGINE ----------------
  function computeLiveMetrics() {
    const today = todayKey();
    const yest = offsetDateKey(1);

    const last7 = [];
    let weekStudyMin = 0;
    let weekExerciseMin = 0;

    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const k = dateKeyFrom(d);
      const h = state.history[k] || { studyMin: 0, exerciseMin: 0, stepsDone: 0 };
      const label = d.toLocaleDateString('es-MX', { weekday: 'short' }).replace('.', '').slice(0, 2);
      const totalDay = h.studyMin + h.exerciseMin;
      weekStudyMin += h.studyMin;
      weekExerciseMin += h.exerciseMin;
      last7.push({
        key: k,
        label: label.charAt(0).toUpperCase() + label.slice(1),
        fullDate: d.toLocaleDateString('es-MX', { weekday: 'long', day: 'numeric', month: 'short' }),
        studyMin: h.studyMin,
        exerciseMin: h.exerciseMin,
        stepsDone: h.stepsDone || 0,
        totalMin: totalDay
      });
    }

    const todayEntry = state.history[today] || { studyMin: 0, exerciseMin: 0, stepsDone: 0 };
    const yestEntry = state.history[yest] || { studyMin: 0, exerciseMin: 0, stepsDone: 0 };

    const doneSteps = Object.values(state.checkedMilestones).filter(Boolean).length;
    const remainingRatio = Math.max(0, 1 - doneSteps / ALL_STEPS.length);
    const baseMonthsForGoal = 9.0 * (480 / state.weeklyGoalMin);
    const baseRemainingMonths = baseMonthsForGoal * remainingRatio;

    // Days tracked since startDate (1 to 7 window for live responsiveness)
    const daysElapsed = Math.max(
      1,
      Math.min(7, Math.round((new Date(today + 'T00:00:00') - new Date((state.startDate || today) + 'T00:00:00')) / 86400000) + 1)
    );

    const totalEverStudy = Object.values(state.history).reduce((acc, h) => acc + (h.studyMin || 0), 0);
    const expectedDailyStudy = state.weeklyGoalMin / 7;

    let projectedMonths = baseRemainingMonths;
    let zone = 'ideal'; // 'start' | 'ahead' | 'ideal' | 'slow'
    let headline = 'Listo para arrancar tu curva';
    let desc = 'Inicia tu primer bloque o completa el Paso 1 para ver tu ritmo y fecha estimada en vivo.';

    if (doneSteps === ALL_STEPS.length) {
      projectedMonths = 0;
      zone = 'ahead';
      headline = 'Plan completado al 100%';
      desc = 'Mantén tu curva activa practicando inglés y tus bloques diarios.';
    } else if (totalEverStudy === 0 && doneSteps === 0) {
      zone = 'start';
      projectedMonths = baseRemainingMonths;
    } else {
      // Actual daily pace across elapsed window (up to 7 days)
      const actualDaily = weekStudyMin / daysElapsed;
      // Give gentle credit if user checked off steps today even before running timer
      const effectiveDaily = Math.max(actualDaily, doneSteps > 0 && weekStudyMin === 0 ? expectedDailyStudy * 0.9 : actualDaily);
      const paceRatio = Math.min(1.65, Math.max(0.45, effectiveDaily / expectedDailyStudy));
      projectedMonths = baseRemainingMonths / paceRatio;

      const diffMonths = projectedMonths - baseRemainingMonths;
      if (paceRatio >= 1.1) {
        zone = 'ahead';
        headline = 'Vas por delante de tu meta';
        desc = `Llevas ${weekStudyMin} min de estudio esta semana. A este ritmo acortas tu llegada en ${Math.abs(diffMonths).toFixed(1)} meses.`;
      } else if (paceRatio >= 0.85) {
        zone = 'ideal';
        headline = 'Estás en tu zona ideal';
        desc = `Buen equilibrio: llevas ${weekStudyMin} min esta semana y mantienes firme tu meta sin saturarte.`;
      } else {
        zone = 'slow';
        headline = 'Tu ritmo bajó un poco';
        desc = `A este ritmo tu fecha subiría +${Math.max(0.2, diffMonths).toFixed(1)} meses. Completa 1 bloque hoy para recuperar tu curva.`;
      }
    }

    // Estimated target month & year
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + Math.round(projectedMonths * 30.4));
    const etaDateStr = projectedMonths === 0
      ? 'Logrado'
      : targetDate.toLocaleDateString('es-MX', { month: 'short', year: 'numeric' }).replace('.', '');

    return {
      last7,
      weekStudyMin,
      weekExerciseMin,
      todayTotalMin: todayEntry.studyMin + todayEntry.exerciseMin,
      yestTotalMin: yestEntry.studyMin + yestEntry.exerciseMin,
      projectedMonths,
      etaDateStr: etaDateStr.charAt(0).toUpperCase() + etaDateStr.slice(1),
      zone,
      headline,
      desc,
      doneSteps
    };
  }

  // ---------------- SOFT ORGANIC CELEBRATION ----------------
  const canvas = document.getElementById('celebration-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let rafId = null;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  function celebrate(count = 36) {
    const colors = ['#16A364', '#4ADE80', '#A7F3D0', '#F59E0B', '#38BDF8'];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: canvas.width * (0.28 + Math.random() * 0.44),
        y: canvas.height * 0.30,
        vx: (Math.random() - 0.5) * 8.5,
        vy: -Math.random() * 8 - 2,
        r: 3 + Math.random() * 3.8,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 1
      });
    }
    if (!rafId) stepParticles();
  }

  function stepParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles = particles.filter((p) => p.life > 0.03);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.24;
      p.life -= 0.018;
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    if (particles.length) rafId = requestAnimationFrame(stepParticles);
    else { rafId = null; ctx.clearRect(0, 0, canvas.width, canvas.height); }
  }

  // ---------------- MANUAL TIMER ENGINE (LOGS REAL ELAPSED MINUTES LIVE) ----------------
  function commitElapsedSinceStart() {
    if (!state.timerEndTs) return;
    const left = Math.max(0, Math.round((state.timerEndTs - Date.now()) / 1000));
    const elapsedSec = Math.max(0, (state.timerStartedRemSec ?? left) - left);
    setTargetRemaining(state, left);

    const minsEarned = Math.floor(elapsedSec / 60);
    if (minsEarned >= 1) {
      const kind = state.timerTarget === 'exercise' ? 'exercise' : 'study';
      addMinutesToHistory(kind, minsEarned);
      if (state.timerTarget !== 'step' && state.daily[state.timerTarget]) {
        state.daily[state.timerTarget].loggedMin = (state.daily[state.timerTarget].loggedMin || 0) + minsEarned;
      }
    }
  }

  function pauseTimer(notify = true) {
    if (state.timerRunning) commitElapsedSinceStart();
    state.timerRunning = false;
    state.timerEndTs = null;
    clearInterval(timerInterval);
    timerInterval = null;
    saveState();
    vibrate(14);
    renderAll();
    if (notify) showToast('En pausa — tu avance quedó guardado');
  }

  function startTimer(target = state.timerTarget) {
    if (state.timerRunning && state.timerTarget !== target) {
      pauseTimer(false);
    }
    state.timerTarget = target;

    if (target !== 'step' && state.daily[target].done) {
      const def = [...STUDY_BLOCKS_DEF, EXERCISE_BLOCK_DEF].find((b) => b.id === target);
      state.daily[target].done = false;
      state.daily[target].remainingSec = def.minutes * 60;
      state.daily[target].loggedMin = 0;
    }

    let rem = getTargetRemaining(state);
    if (rem <= 0) {
      rem = getTargetTotalSec(state);
      setTargetRemaining(state, rem);
    }

    state.timerStartedRemSec = rem;
    state.timerRunning = true;
    state.timerEndTs = Date.now() + rem * 1000;
    saveState();
    vibrate(18);
    ensureLoop();
    renderAll();
  }

  function resetTimer() {
    state.timerRunning = false;
    state.timerEndTs = null;
    clearInterval(timerInterval);
    timerInterval = null;
    setTargetRemaining(state, getTargetTotalSec(state));
    saveState();
    renderAll();
    showToast('Tiempo reiniciado');
  }

  function ensureLoop() {
    clearInterval(timerInterval);
    if (!state.timerRunning || !state.timerEndTs) return;
    timerInterval = setInterval(() => {
      const left = Math.max(0, Math.round((state.timerEndTs - Date.now()) / 1000));
      setTargetRemaining(state, left);
      updateTimerDigitsOnly();
      if (left <= 0) {
        commitElapsedSinceStart();
        state.timerRunning = false;
        state.timerEndTs = null;
        clearInterval(timerInterval);
        timerInterval = null;
        if (state.timerTarget !== 'step') {
          toggleBlockDone(state.timerTarget, true);
        } else {
          celebrate(42);
          vibrate([25, 35, 50]);
          saveState();
          renderAll();
          showToast('Sesión sumada a tu curva de hoy');
        }
      }
    }, 450);
  }

  function updateTimerDigitsOnly() {
    const rem = getTargetRemaining(state);
    const total = getTargetTotalSec(state);
    document.getElementById('timer-display').textContent = formatMMSS(rem);
    const pct = total ? Math.min(100, Math.max(0, ((total - rem) / total) * 100)) : 0;
    document.getElementById('timer-bar-fill').style.width = `${pct}%`;

    if (state.timerTarget !== 'step') {
      const btn = document.querySelector(`[data-block-start="${state.timerTarget}"]`);
      if (btn) btn.textContent = `Pausar · ${formatMMSS(rem)}`;
    }
  }

  // ---------------- ACTIONS ----------------
  function toggleBlockDone(blockId, forceDone = null) {
    const def = [...STUDY_BLOCKS_DEF, EXERCISE_BLOCK_DEF].find((b) => b.id === blockId);
    const blk = state.daily[blockId];
    if (!def || !blk) return;

    const nextDone = forceDone !== null ? forceDone : !blk.done;
    blk.done = nextDone;

    if (state.timerTarget === blockId && state.timerRunning) {
      commitElapsedSinceStart();
      state.timerRunning = false;
      state.timerEndTs = null;
      clearInterval(timerInterval);
      timerInterval = null;
    }

    if (nextDone) {
      const alreadyLogged = blk.loggedMin || 0;
      const missingMin = Math.max(0, def.minutes - alreadyLogged);
      if (missingMin > 0) {
        addMinutesToHistory(def.kind, missingMin);
        blk.loggedMin = def.minutes;
      }
      blk.remainingSec = 0;
      vibrate([20, 30]);
      celebrate(36);
      showToast(`+${def.minutes} min sumados a tu curva`);
    } else {
      const logged = blk.loggedMin || 0;
      if (logged > 0) {
        const entry = ensureDayEntry(state, todayKey());
        if (def.kind === 'exercise') entry.exerciseMin = Math.max(0, entry.exerciseMin - logged);
        else entry.studyMin = Math.max(0, entry.studyMin - logged);
      }
      blk.loggedMin = 0;
      blk.remainingSec = def.minutes * 60;
    }

    saveState();
    renderAll();
  }

  function toggleMilestone(id, fromFocusCard = false) {
    const wasDone = Boolean(state.checkedMilestones[id]);
    state.checkedMilestones[id] = !wasDone;
    const entry = ensureDayEntry(state, todayKey());

    if (!wasDone) {
      entry.stepsDone = (entry.stepsDone || 0) + 1;
      registerDailyActivity();
      vibrate([22, 35]);
      celebrate(48);
      if (fromFocusCard) {
        if (state.timerTarget === 'step' && state.timerRunning) pauseTimer(false);
        state.stepRemainingSec = state.stepDurationMin * 60;
        const card = document.getElementById('focus-card');
        card.classList.remove('step-swapping');
        void card.offsetWidth;
        card.classList.add('step-swapping');
      }
      showToast('Paso completado — tu proyección se actualizó');
    } else {
      entry.stepsDone = Math.max(0, (entry.stepsDone || 0) - 1);
    }

    saveState();
    renderAll();
  }

  // ---------------- WEEKLY ORGANIC CURVE SVG ----------------
  function renderWeeklyWave(metrics) {
    const wrap = document.getElementById('weekly-wave-wrap');
    const daysRow = document.getElementById('week-days-row');
    const days = metrics.last7;

    const w = 320;
    const h = 92;
    const padX = 18;
    const idealMin = Math.max(45, Math.round(state.weeklyGoalMin / 6));
    const maxVal = Math.max(idealMin * 1.4, ...days.map((d) => d.totalMin));

    const pts = days.map((d, i) => {
      const x = padX + (i * (w - padX * 2)) / 6;
      const ratio = Math.min(1, d.totalMin / maxVal);
      const y = h - 14 - ratio * (h - 30);
      return { x, y, d };
    });

    // Smooth cubic bezier curve
    let pathD = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i];
      const p1 = pts[i + 1];
      const cx = ((p0.x + p1.x) / 2).toFixed(1);
      pathD += ` C ${cx} ${p0.y.toFixed(1)}, ${cx} ${p1.y.toFixed(1)}, ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
    }

    const areaD = `${pathD} L ${pts[pts.length - 1].x.toFixed(1)} ${h - 6} L ${pts[0].x.toFixed(1)} ${h - 6} Z`;
    const idealY = (h - 14 - (idealMin / maxVal) * (h - 30)).toFixed(1);

    const dotsHtml = pts
      .map((p) => {
        const isSel = p.d.key === state.selectedDayKey;
        const r = isSel ? 5.5 : (p.d.totalMin > 0 ? 4 : 3);
        const fill = isSel ? '#13261E' : (p.d.totalMin > 0 ? '#16A364' : '#CBD5CE');
        return `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${r}" fill="${fill}" stroke="#FFFFFF" stroke-width="2" />`;
      })
      .join('');

    wrap.innerHTML = `
      <svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none">
        <defs>
          <linearGradient id="waveGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#22C57B" stop-opacity="0.34" />
            <stop offset="100%" stop-color="#22C57B" stop-opacity="0.02" />
          </linearGradient>
        </defs>
        <!-- Ideal zone band -->
        <rect x="0" y="${Math.max(6, idealY - 12)}" width="${w}" height="24" rx="12" fill="#E5F8EE" opacity="0.65" />
        <line x1="8" y1="${idealY}" x2="${w - 8}" y2="${idealY}" stroke="#16A364" stroke-dasharray="3 4" stroke-opacity="0.35" stroke-width="1" />
        <path d="${areaD}" fill="url(#waveGrad)" />
        <path d="${pathD}" fill="none" stroke="#16A364" stroke-width="3" stroke-linecap="round" />
        ${dotsHtml}
      </svg>
    `;

    daysRow.innerHTML = '';
    days.forEach((d) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `day-pill-btn ${d.totalMin > 0 || d.stepsDone > 0 ? 'has-data' : ''} ${d.key === state.selectedDayKey ? 'is-selected' : ''}`;
      btn.dataset.pickDay = d.key;
      btn.innerHTML = `<span>${d.label}</span><span class="day-mini-dot"></span>`;
      daysRow.appendChild(btn);
    });

    const sel = days.find((d) => d.key === state.selectedDayKey) || days[days.length - 1];
    const strip = document.getElementById('day-detail-strip');
    const capDate = sel.fullDate.charAt(0).toUpperCase() + sel.fullDate.slice(1);
    if (sel.totalMin === 0 && sel.stepsDone === 0) {
      strip.textContent = `${capDate}: sin tiempo registrado aún.`;
    } else {
      const parts = [];
      if (sel.studyMin > 0) parts.push(`${sel.studyMin} min estudio`);
      if (sel.exerciseMin > 0) parts.push(`${sel.exerciseMin} min ejercicio`);
      if (sel.stepsDone > 0) parts.push(`${sel.stepsDone} paso(s)`);
      strip.textContent = `${capDate}: ${parts.join(' · ')}`;
    }
  }

  // ---------------- RENDER ALL ----------------
  function renderAhora() {
    const metrics = computeLiveMetrics();

    // Header
    const dateStr = new Date().toLocaleDateString('es-MX', { weekday: 'short', day: 'numeric', month: 'short' });
    document.getElementById('today-date-label').textContent = dateStr.charAt(0).toUpperCase() + dateStr.slice(1);
    document.getElementById('streak-count').textContent = state.streak;
    document.getElementById('header-steps-text').textContent = `${metrics.doneSteps}/${ALL_STEPS.length}`;

    // #1 Focus Step Card
    const nextInfo = getNextStepInfo();
    const completeBtn = document.getElementById('complete-current-step-btn');

    if (nextInfo) {
      document.getElementById('focus-phase-ico').innerHTML = ICONS[nextInfo.step.phaseIcon] || ICONS.start;
      document.getElementById('focus-step-counter').textContent = `Paso ${nextInfo.index} de ${nextInfo.total}`;
      document.getElementById('focus-phase-name').textContent = nextInfo.step.phaseTitle.split('·')[0].trim();
      document.getElementById('focus-step-title').textContent = nextInfo.step.text;
      document.getElementById('focus-step-note').textContent = nextInfo.step.note;
      completeBtn.dataset.stepId = nextInfo.step.id;
      completeBtn.style.display = 'inline-flex';
    } else {
      document.getElementById('focus-phase-ico').innerHTML = ICONS.arch;
      document.getElementById('focus-step-counter').textContent = 'Plan completo';
      document.getElementById('focus-phase-name').textContent = 'Meta lograda';
      document.getElementById('focus-step-title').textContent = 'Terminaste los 27 pasos de tu mapa';
      document.getElementById('focus-step-note').textContent = 'Sigue alimentando tu curva diaria con inglés y ejercicio.';
      completeBtn.style.display = 'none';
    }

    // Timer box
    const timerBox = document.getElementById('timer-box');
    timerBox.classList.toggle('is-running', state.timerRunning);

    const statusLbl = document.getElementById('timer-status-label');
    const sessionLbl = document.getElementById('active-session-label');
    const pillsWrap = document.getElementById('duration-pills');

    if (state.timerTarget === 'step') {
      sessionLbl.textContent = 'Enfocado en: Paso actual';
      pillsWrap.style.display = 'inline-flex';
      document.querySelectorAll('#duration-pills .dur-chip').forEach((p) => {
        p.classList.toggle('active', Number(p.dataset.min) === state.stepDurationMin);
      });
    } else {
      const def = [...STUDY_BLOCKS_DEF, EXERCISE_BLOCK_DEF].find((b) => b.id === state.timerTarget);
      sessionLbl.textContent = `Enfocado en: ${def ? def.title : 'Actividad'}`;
      pillsWrap.style.display = 'none';
    }

    statusLbl.textContent = state.timerRunning
      ? 'Sumando tiempo · pausa en 1 toque cuando necesites'
      : 'En pausa · toca Iniciar cuando estés listo';

    document.getElementById('timer-toggle-ico').innerHTML = state.timerRunning ? ICONS.pause : ICONS.play;
    document.getElementById('timer-toggle-text').textContent = state.timerRunning
      ? 'Pausar'
      : (getTargetRemaining(state) < getTargetTotalSec(state) ? 'Reanudar' : 'Iniciar');
    updateTimerDigitsOnly();

    // #2 Live Rhythm & Dynamic ETA Card
    const zoneBadge = document.getElementById('pace-zone-badge');
    const etaBox = document.getElementById('eta-box');
    zoneBadge.classList.remove('zone-ahead', 'zone-slow');
    etaBox.classList.remove('eta-slow');

    if (metrics.zone === 'ahead') {
      zoneBadge.textContent = 'Ritmo adelantado';
      zoneBadge.classList.add('zone-ahead');
    } else if (metrics.zone === 'slow') {
      zoneBadge.textContent = 'Ritmo bajo';
      zoneBadge.classList.add('zone-slow');
      etaBox.classList.add('eta-slow');
    } else if (metrics.zone === 'start') {
      zoneBadge.textContent = 'Punto de partida';
    } else {
      zoneBadge.textContent = 'Zona ideal';
    }

    document.getElementById('rhythm-headline').textContent = metrics.headline;
    document.getElementById('rhythm-desc').textContent = metrics.desc;
    document.getElementById('eta-months-val').textContent = metrics.projectedMonths === 0
      ? 'Listo'
      : `${metrics.projectedMonths.toFixed(1)} meses`;
    document.getElementById('eta-date-val').textContent = metrics.etaDateStr;

    document.getElementById('stat-yesterday').textContent = `${metrics.yestTotalMin} min`;
    document.getElementById('stat-today').textContent = `${metrics.todayTotalMin} min`;
    document.getElementById('stat-week').textContent = `${metrics.weekStudyMin} / ${state.weeklyGoalMin}m`;

    renderWeeklyWave(metrics);

    // #3 Daily Blocks (+ optional exercise)
    const exBtn = document.getElementById('toggle-exercise-btn');
    exBtn.classList.toggle('active', state.exerciseEnabled);
    exBtn.textContent = state.exerciseEnabled ? 'Ejercicio activo' : '+ Ejercicio';

    const defs = activeBlocksDefs(state);
    const doneBlocks = defs.filter((b) => state.daily[b.id].done).length;
    document.getElementById('today-summary-sub').textContent = `${doneBlocks} de ${defs.length} completadas · suman a tu curva al instante`;

    const list = document.getElementById('daily-blocks-list');
    list.innerHTML = '';

    defs.forEach((b) => {
      const st = state.daily[b.id];
      const isActive = state.timerTarget === b.id;
      const isRunning = isActive && state.timerRunning;

      const card = document.createElement('div');
      card.className = `block-card ${st.done ? 'is-done' : ''} ${isActive ? 'is-active' : ''} ${b.kind === 'exercise' ? 'is-exercise' : ''}`;
      card.innerHTML = `
        <div class="block-left">
          <button class="check-btn ${st.done ? 'checked' : ''}" data-block-check="${b.id}" type="button" aria-label="Completar ${b.title}">
            ${ICONS.check}
          </button>
          <span class="ico-badge">${ICONS[b.icon]}</span>
          <div class="block-info">
            <p class="block-name">${b.title}</p>
            <p class="block-sub">${b.context}</p>
          </div>
        </div>
        <button class="pill-mini-btn ${isRunning ? 'running' : ''}" data-block-start="${b.id}" type="button">
          ${st.done ? 'Listo' : isRunning ? `Pausar · ${formatMMSS(st.remainingSec)}` : `${Math.ceil(st.remainingSec / 60)}m`}
        </button>
      `;
      list.appendChild(card);
    });
  }

  function renderMapa() {
    const doneSteps = Object.values(state.checkedMilestones).filter(Boolean).length;
    const pct = Math.round((doneSteps / ALL_STEPS.length) * 100);
    const nextInfo = getNextStepInfo();
    const nextId = nextInfo ? nextInfo.step.id : null;

    document.getElementById('map-total-pct').textContent = `${pct}%`;
    document.getElementById('map-total-bar').style.width = `${pct}%`;
    document.getElementById('map-total-counts').textContent = `${doneSteps} de ${ALL_STEPS.length} pasos completados`;

    const container = document.getElementById('roadmap-container');
    container.innerHTML = '';

    let num = 0;
    ROADMAP.forEach((phase) => {
      const pDone = phase.items.filter((i) => state.checkedMilestones[i.id]).length;
      const collapsed = Boolean(state.collapsedPhases[phase.id]);
      const card = document.createElement('div');
      card.className = `phase-card ${collapsed ? 'collapsed' : ''}`;

      const rowsHtml = phase.items
        .map((it) => {
          num += 1;
          const isDone = Boolean(state.checkedMilestones[it.id]);
          const isNext = it.id === nextId;
          const nStr = String(num).padStart(2, '0');
          return `
            <div class="milestone-row ${isDone ? 'done' : ''} ${isNext ? 'is-next' : ''}" data-ms-id="${it.id}">
              <span class="check-btn ${isDone ? 'checked' : ''}">${ICONS.check}</span>
              <div class="ms-content">
                <span class="ms-num">${isNext ? `PASO ${nStr} · SIGUIENTE` : `PASO ${nStr}`}</span>
                <span class="ms-text">${it.text}</span>
              </div>
            </div>
          `;
        })
        .join('');

      card.innerHTML = `
        <button class="phase-header" data-phase-toggle="${phase.id}" type="button">
          <div class="phase-head-left">
            <span class="ico-badge">${ICONS[phase.icon]}</span>
            <div>
              <h3 class="phase-title">${phase.title}</h3>
              <p class="phase-sub">${phase.sub}</p>
            </div>
          </div>
          <span class="phase-count ${pDone === phase.items.length ? 'all-done' : ''}">${pDone}/${phase.items.length}</span>
        </button>
        <div class="phase-body">${rowsHtml}</div>
      `;
      container.appendChild(card);
    });
  }

  function renderIngles() {
    const prompt = ENGLISH_PROMPTS[state.promptIdx % ENGLISH_PROMPTS.length];
    document.getElementById('daily-english-prompt').textContent = prompt.q;
    document.getElementById('daily-english-tip').textContent = prompt.tip;

    document.getElementById('sentences-count').textContent = `${state.sentences.length} guardadas`;
    const list = document.getElementById('sentences-list');
    list.innerHTML = '';

    if (state.sentences.length === 0) {
      list.innerHTML = `<div class="card"><p class="muted-sm">Todavía no guardas frases. Escribe tu primera frase arriba para leerla en voz alta al salir.</p></div>`;
    } else {
      state.sentences.slice(0, 15).forEach((s) => {
        const div = document.createElement('div');
        div.className = 'sentence-card';
        div.innerHTML = `
          <div>
            <p class="sentence-text"></p>
            <p class="sentence-date">${s.date}</p>
          </div>
          <div class="sentence-btns">
            <button class="small-ico-btn" data-speak="${encodeURIComponent(s.text)}" type="button" aria-label="Escuchar">${ICONS.speaker}</button>
            <button class="small-ico-btn" data-del-sent="${s.id}" type="button" aria-label="Eliminar">${ICONS.trash}</button>
          </div>
        `;
        div.querySelector('.sentence-text').textContent = s.text;
        list.appendChild(div);
      });
    }

    const fc = FLASHCARDS[state.cardIdx % FLASHCARDS.length];
    document.getElementById('fc-tag').textContent = fc.tag;
    document.getElementById('fc-en').textContent = fc.en;
    document.getElementById('fc-ex').textContent = fc.ex;
    document.getElementById('fc-es').textContent = fc.es;
    document.getElementById('fc-es-ex').textContent = fc.esEx;
  }

  function buildGCalLink(blockDef, hhmm) {
    const [hh, mm] = hhmm.split(':').map(Number);
    const start = new Date();
    start.setHours(hh, mm, 0, 0);
    if (start < new Date()) start.setDate(start.getDate() + 1);
    const end = new Date(start.getTime() + blockDef.minutes * 60000);
    const fmt = (d) =>
      `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}T${String(d.getHours()).padStart(2, '0')}${String(d.getMinutes()).padStart(2, '0')}00`;

    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: `${blockDef.title} · Pulso`,
      details: `${blockDef.context}. Abre Pulso e inicia el reloj solo cuando ya puedas sentarte.`,
      dates: `${fmt(start)}/${fmt(end)}`,
      recur: 'RRULE:FREQ=WEEKLY;BYDAY=MO,TU,WE,TH,FR'
    });
    return `https://calendar.google.com/calendar/render?${params.toString()}`;
  }

  function renderAvisos() {
    document.querySelectorAll('.seg-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.preset === state.preset);
    });

    document.querySelectorAll('#weekly-goal-pills .dur-chip').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.goal) === state.weeklyGoalMin);
    });

    const wrap = document.getElementById('schedule-editors');
    wrap.innerHTML = '';
    STUDY_BLOCKS_DEF.forEach((b) => {
      const val = state.schedule[b.id] || '09:00';
      const row = document.createElement('div');
      row.className = 'schedule-row';
      row.innerHTML = `
        <div>
          <label for="t-${b.id}">${b.title}</label>
          <small>${b.minutes} min · Lunes a Viernes</small>
        </div>
        <div class="schedule-right">
          <input class="time-input" type="time" id="t-${b.id}" data-sched-id="${b.id}" value="${val}" />
          <a class="gcal-mini" href="${buildGCalLink(b, val)}" target="_blank" rel="noopener">+ GCal</a>
        </div>
      `;
      wrap.appendChild(row);
    });

    document.querySelectorAll('[data-svg]').forEach((el) => {
      el.innerHTML = ICONS[el.dataset.svg] || '';
    });
  }

  function renderAll() {
    renderAhora();
    renderMapa();
    renderIngles();
    renderAvisos();
  }

  // ---------------- ICS DOWNLOAD ----------------
  function downloadICS() {
    const now = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    const stamp = `${now.getUTCFullYear()}${pad(now.getUTCMonth() + 1)}${pad(now.getUTCDate())}T${pad(now.getUTCHours())}${pad(now.getUTCMinutes())}${pad(now.getUTCSeconds())}Z`;

    const events = STUDY_BLOCKS_DEF.map((b) => {
      const [hh, mm] = (state.schedule[b.id] || '09:00').split(':').map(Number);
      const start = new Date();
      start.setHours(hh, mm, 0, 0);
      if (start < now) start.setDate(start.getDate() + 1);
      const end = new Date(start.getTime() + b.minutes * 60000);
      const fmtLocal = (d) =>
        `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;

      return [
        'BEGIN:VEVENT',
        `UID:pulso-${b.id}-${Date.now()}@pulso.local`,
        `DTSTAMP:${stamp}`,
        `DTSTART:${fmtLocal(start)}`,
        `DTEND:${fmtLocal(end)}`,
        'RRULE:FREQ=WEEKLY;BYDAY=MO,TU,WE,TH,FR',
        `SUMMARY:${b.title} (Pulso)`,
        `DESCRIPTION:${b.context}. Inicia tu reloj en la app solo cuando ya puedas sentarte.`,
        'BEGIN:VALARM',
        'TRIGGER:-PT5M',
        'ACTION:DISPLAY',
        `DESCRIPTION:Recordatorio: ${b.title}`,
        'END:VALARM',
        'END:VEVENT'
      ].join('\r\n');
    }).join('\r\n');

    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Pulso//Ritmo de Estudio//ES',
      'CALSCALE:GREGORIAN',
      events,
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'recordatorios-pulso.ics';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Recordatorios descargados — ábrelos para agregarlos al calendario');
  }

  function speakEnglish(text) {
    if (!text || !text.trim()) return showToast('Escribe una frase primero');
    if (!('speechSynthesis' in window)) return showToast('Audio no disponible en este navegador');
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text.trim());
    u.lang = 'en-US';
    u.rate = 0.9;
    window.speechSynthesis.speak(u);
  }

  function switchTab(tabId) {
    document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
    document.getElementById(`view-${tabId}`).classList.add('active');
    document.querySelectorAll('.nav-pill').forEach((n) => {
      n.classList.toggle('active', n.dataset.tab === tabId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ---------------- EVENTS ----------------
  document.querySelectorAll('.nav-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      vibrate(10);
      switchTab(btn.dataset.tab);
    });
  });

  document.getElementById('timer-toggle-btn').addEventListener('click', () => {
    if (state.timerRunning) pauseTimer(true);
    else startTimer(state.timerTarget);
  });

  document.getElementById('timer-reset-btn').addEventListener('click', resetTimer);

  document.getElementById('complete-current-step-btn').addEventListener('click', (e) => {
    const id = e.currentTarget.dataset.stepId;
    if (id) toggleMilestone(id, true);
  });

  document.getElementById('duration-pills').addEventListener('click', (e) => {
    const pill = e.target.closest('.dur-chip');
    if (!pill) return;
    const min = Number(pill.dataset.min);
    if (state.timerRunning) pauseTimer(false);
    state.timerTarget = 'step';
    state.stepDurationMin = min;
    state.stepRemainingSec = min * 60;
    saveState();
    renderAhora();
  });

  document.getElementById('toggle-exercise-btn').addEventListener('click', () => {
    state.exerciseEnabled = !state.exerciseEnabled;
    saveState();
    renderAhora();
    vibrate(12);
    showToast(state.exerciseEnabled ? 'Bloque de ejercicio agregado a tu día' : 'Bloque de ejercicio oculto');
  });

  document.getElementById('weekly-goal-pills').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-goal]');
    if (!btn) return;
    state.weeklyGoalMin = Number(btn.dataset.goal);
    saveState();
    renderAll();
    showToast(`Meta ajustada a ${state.weeklyGoalMin / 60} horas por semana`);
  });

  document.addEventListener('click', (e) => {
    const goto = e.target.closest('[data-goto]');
    if (goto) { switchTab(goto.dataset.goto); return; }

    const pickDay = e.target.closest('[data-pick-day]');
    if (pickDay) {
      state.selectedDayKey = pickDay.dataset.pickDay;
      renderAhora();
      return;
    }

    const bCheck = e.target.closest('[data-block-check]');
    if (bCheck) { toggleBlockDone(bCheck.dataset.blockCheck); return; }

    const bStart = e.target.closest('[data-block-start]');
    if (bStart) {
      const id = bStart.dataset.blockStart;
      if (state.timerTarget === id && state.timerRunning) pauseTimer(true);
      else {
        startTimer(id);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    const pToggle = e.target.closest('[data-phase-toggle]');
    if (pToggle) {
      const pid = pToggle.dataset.phaseToggle;
      state.collapsedPhases[pid] = !state.collapsedPhases[pid];
      saveState();
      renderMapa();
      return;
    }

    const ms = e.target.closest('[data-ms-id]');
    if (ms) { toggleMilestone(ms.dataset.msId, false); return; }

    const spk = e.target.closest('[data-speak]');
    if (spk) { speakEnglish(decodeURIComponent(spk.dataset.speak)); return; }

    const del = e.target.closest('[data-del-sent]');
    if (del) {
      state.sentences = state.sentences.filter((s) => s.id !== del.dataset.delSent);
      saveState();
      renderIngles();
      showToast('Frase eliminada');
      return;
    }

    const preset = e.target.closest('[data-preset]');
    if (preset) {
      state.preset = preset.dataset.preset;
      state.schedule = { ...SHIFT_PRESETS[state.preset] };
      saveState();
      renderAvisos();
      showToast('Horarios ajustados al turno');
    }
  });

  document.getElementById('new-prompt-btn').addEventListener('click', () => {
    state.promptIdx = (state.promptIdx + 1) % ENGLISH_PROMPTS.length;
    saveState();
    renderIngles();
  });

  document.getElementById('save-sentence-btn').addEventListener('click', () => {
    const input = document.getElementById('english-input');
    const txt = input.value.trim();
    if (!txt) return showToast('Escribe una frase primero');
    state.sentences.unshift({
      id: String(Date.now()),
      text: txt,
      date: new Date().toLocaleDateString('es-MX', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })
    });
    registerDailyActivity();
    input.value = '';
    vibrate(18);
    celebrate(28);
    saveState();
    renderAll();
    showToast('Frase guardada para leer en voz alta');
  });

  document.getElementById('speak-draft-btn').addEventListener('click', () => {
    speakEnglish(document.getElementById('english-input').value);
  });

  const flashcard = document.getElementById('flashcard');
  flashcard.addEventListener('click', (e) => {
    if (e.target.closest('#fc-speak-btn')) return;
    flashcard.classList.toggle('flipped');
    vibrate(10);
  });
  document.getElementById('fc-speak-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    const fc = FLASHCARDS[state.cardIdx % FLASHCARDS.length];
    speakEnglish(`${fc.en}. ${fc.ex.replace(/"/g, '')}`);
  });
  document.getElementById('next-card-btn').addEventListener('click', () => {
    flashcard.classList.remove('flipped');
    state.cardIdx = (state.cardIdx + 1) % FLASHCARDS.length;
    saveState();
    renderIngles();
  });

  document.getElementById('schedule-editors').addEventListener('change', (e) => {
    const inp = e.target.closest('[data-sched-id]');
    if (!inp) return;
    state.schedule[inp.dataset.schedId] = inp.value;
    saveState();
    renderAvisos();
  });

  document.getElementById('download-ics-btn').addEventListener('click', downloadICS);

  document.getElementById('export-backup-btn').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `respaldo-pulso-${todayKey()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Copia de respaldo guardada');
  });

  document.getElementById('import-backup-input').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        state = { ...defaultState(), ...JSON.parse(reader.result) };
        saveState();
        renderAll();
        celebrate(36);
        showToast('Respaldo restaurado');
      } catch {
        showToast('Archivo inválido');
      }
    };
    reader.readAsText(file);
  });

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js?v=4').catch(() => {});
    });
  }

  ensureLoop();
  renderAll();
})();
