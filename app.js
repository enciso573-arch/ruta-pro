(() => {
  'use strict';

  const STORAGE_KEY = 'pulso_ruta_state_v4';

  // ---------------- LIVE SKY ENGINE (MINUTE-BY-MINUTE SOLAR/LUNAR + WEATHER) ----------------
  const SKY_KEYFRAMES = [
    { h: 0.0,  top: [22, 32, 62],    mid: [48, 62, 102],   cloud: [196, 208, 232], stars: 1.0 },
    { h: 4.5,  top: [28, 38, 72],    mid: [64, 74, 114],   cloud: [204, 212, 234], stars: 0.85 },
    { h: 6.2,  top: [246, 186, 158], mid: [253, 228, 210], cloud: [255, 245, 238], stars: 0.15 },
    { h: 8.0,  top: [217, 239, 246], mid: [238, 248, 252], cloud: [255, 255, 255], stars: 0.0 },
    { h: 12.5, top: [198, 233, 248], mid: [232, 247, 253], cloud: [255, 255, 255], stars: 0.0 },
    { h: 16.5, top: [220, 238, 247], mid: [242, 248, 250], cloud: [255, 255, 255], stars: 0.0 },
    { h: 18.2, top: [249, 180, 138], mid: [254, 224, 200], cloud: [255, 242, 232], stars: 0.08 },
    { h: 19.6, top: [64, 62, 114],   mid: [148, 126, 174], cloud: [222, 216, 236], stars: 0.65 },
    { h: 21.0, top: [24, 34, 66],    mid: [54, 68, 110],   cloud: [198, 210, 234], stars: 0.95 },
    { h: 24.0, top: [22, 32, 62],    mid: [48, 62, 102],   cloud: [196, 208, 232], stars: 1.0 }
  ];

  // Preview modes so user can see every phase + rain on tap, then return to Live
  const SKY_MODES = [
    { id: 'live',    label: 'En vivo' },
    { id: 'dawn',    label: 'Amanecer',  hour: 6.3,  rain: false },
    { id: 'morning', label: 'Mañana',    hour: 10.5, rain: false },
    { id: 'sunset',  label: 'Atardecer', hour: 18.2, rain: false },
    { id: 'night',   label: 'Noche',     hour: 22.0, rain: false },
    { id: 'rain',    label: 'Lluvia',    hour: 15.0, rain: true }
  ];

  let skyModeIdx = 0;
  let liveWeather = { isRain: false, isCloudy: false };

  function lerp(a, b, t) { return a + (b - a) * t; }
  function lerpRgb(c1, c2, t) {
    return [Math.round(lerp(c1[0], c2[0], t)), Math.round(lerp(c1[1], c2[1], t)), Math.round(lerp(c1[2], c2[2], t))];
  }
  function rgbStr(c) { return `rgb(${c[0]}, ${c[1]}, ${c[2]})`; }

  function updateSkyScene() {
    const mode = SKY_MODES[skyModeIdx];
    const now = new Date();
    const hourFloat = mode.id === 'live' ? now.getHours() + now.getMinutes() / 60 : mode.hour;
    const isRain = mode.id === 'live' ? liveWeather.isRain : Boolean(mode.rain);
    const isCloudy = mode.id === 'live' ? (liveWeather.isCloudy || isRain) : isRain;

    // Find surrounding keyframes for smooth minute-by-minute interpolation
    let k0 = SKY_KEYFRAMES[0];
    let k1 = SKY_KEYFRAMES[SKY_KEYFRAMES.length - 1];
    for (let i = 0; i < SKY_KEYFRAMES.length - 1; i++) {
      if (hourFloat >= SKY_KEYFRAMES[i].h && hourFloat <= SKY_KEYFRAMES[i + 1].h) {
        k0 = SKY_KEYFRAMES[i];
        k1 = SKY_KEYFRAMES[i + 1];
        break;
      }
    }
    const span = Math.max(0.001, k1.h - k0.h);
    const t = Math.min(1, Math.max(0, (hourFloat - k0.h) / span));

    let topC = lerpRgb(k0.top, k1.top, t);
    let midC = lerpRgb(k0.mid, k1.mid, t);
    let cloudC = lerpRgb(k0.cloud, k1.cloud, t);
    let starsOp = lerp(k0.stars, k1.stars, t);

    // Rainy atmosphere softens sky into cozy pastel storm-slate
    if (isRain) {
      topC = lerpRgb(topC, [142, 168, 190], 0.62);
      midC = lerpRgb(midC, [205, 221, 234], 0.58);
      cloudC = lerpRgb(cloudC, [202, 214, 226], 0.65);
      starsOp *= 0.15;
    }

    const stage = document.getElementById('sky-stage');
    stage.style.background = `linear-gradient(180deg, ${rgbStr(topC)} 0%, ${rgbStr(midC)} 66%, #FFFFFF 100%)`;

    const metaTheme = document.getElementById('meta-theme-color');
    if (metaTheme) metaTheme.setAttribute('content', rgbStr(topC));

    // Sun arc (06:00 -> 19:00)
    const sunEl = document.getElementById('sky-sun');
    if (hourFloat >= 5.5 && hourFloat <= 19.3) {
      const p = Math.min(1, Math.max(0, (hourFloat - 5.8) / (19.0 - 5.8)));
      const sx = 42 + p * 296;
      const sy = 114 - Math.sin(p * Math.PI) * 76;
      const sunAlpha = isRain ? 0.25 : Math.min(1, Math.sin(p * Math.PI) * 2.4);
      sunEl.setAttribute('transform', `translate(${sx.toFixed(1)}, ${sy.toFixed(1)})`);
      sunEl.setAttribute('opacity', String(Math.max(0, sunAlpha).toFixed(2)));

      // Warmer coral-gold sun near sunrise/sunset
      const warmEdge = 1 - Math.sin(p * Math.PI);
      const sunCore = lerpRgb([255, 212, 92], [255, 134, 92], Math.min(1, warmEdge * 1.1));
      document.getElementById('sun-core').setAttribute('fill', rgbStr(sunCore));
      document.getElementById('sun-glow-inner').setAttribute('fill', rgbStr(sunCore));
      document.getElementById('sun-glow-outer').setAttribute('fill', rgbStr(sunCore));
    } else {
      sunEl.setAttribute('opacity', '0');
    }

    // Moon arc (18:45 -> 06:15)
    const moonEl = document.getElementById('sky-moon');
    const isNightArc = hourFloat >= 18.6 || hourFloat <= 6.2;
    if (isNightArc) {
      const shifted = hourFloat >= 18.6 ? hourFloat - 18.6 : hourFloat + (24 - 18.6);
      const mp = Math.min(1, Math.max(0, shifted / 11.6));
      const mx = 46 + mp * 288;
      const my = 112 - Math.sin(mp * Math.PI) * 72;
      const moonAlpha = isRain ? 0.35 : Math.min(1, Math.sin(mp * Math.PI) * 2.5);
      moonEl.setAttribute('transform', `translate(${mx.toFixed(1)}, ${my.toFixed(1)})`);
      moonEl.setAttribute('opacity', String(Math.max(0, moonAlpha).toFixed(2)));
    } else {
      moonEl.setAttribute('opacity', '0');
    }

    // Stars, clouds & rain
    document.getElementById('sky-stars').setAttribute('opacity', starsOp.toFixed(2));
    document.getElementById('sky-rain').setAttribute('opacity', isRain ? '1' : '0');
    document.getElementById('cloud-extra').setAttribute('opacity', isCloudy ? '0.92' : '0');

    document.querySelectorAll('#sky-svg .cloud-shape').forEach((c) => {
      if (!c.closest('#cloud-extra')) c.setAttribute('fill', rgbStr(cloudC));
    });

    // Subtle label pill (e.g. "En vivo · 20:44" or "Lluvia · En vivo" or preview name)
    const labelEl = document.getElementById('sky-mode-text');
    if (mode.id === 'live') {
      const hhmm = now.toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit', hour12: false });
      const phaseName = isRain
        ? 'Lluvia'
        : hourFloat < 5.5 || hourFloat >= 20
          ? 'Noche'
          : hourFloat < 7.5
            ? 'Amanecer'
            : hourFloat < 17
              ? 'Día'
              : 'Atardecer';
      labelEl.textContent = `${phaseName} · ${hhmm}`;
    } else {
      labelEl.textContent = `Vista: ${mode.label} (toca)`;
    }
  }

  async function fetchLiveWeather() {
    // Free Open-Meteo API (no key) — default Bahía de Banderas / Puerto Vallarta, refined by browser GPS if allowed
    let lat = 20.6534;
    let lon = -105.2253;
    try {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=weather_code`;
      const resp = await fetch(url);
      if (resp.ok) {
        const data = await resp.json();
        const code = data?.current?.weather_code ?? 0;
        liveWeather.isRain = code >= 51;
        liveWeather.isCloudy = code >= 2;
        updateSkyScene();
      }
    } catch {
      // Offline-safe fallback: relies smoothly on local clock
    }
  }

  // ---------------- CUSTOM PLAYFUL FLAT ILLUSTRATIONS FOR "PARA HOY" ----------------
  const TILE_ART = {
    en_write: `<svg class="tile-art" viewBox="0 0 48 48" fill="none"><rect x="8" y="8" width="26" height="32" rx="7" fill="#FFD6AD"/><rect x="13" y="16" width="14" height="3" rx="1.5" fill="#F26E4B"/><rect x="13" y="23" width="11" height="3" rx="1.5" fill="#F26E4B" opacity="0.6"/><path d="M27 33L38 22L42 26L31 37L26 38L27 33Z" fill="#2E5AAC"/></svg>`,
    en_listen: `<svg class="tile-art" viewBox="0 0 48 48" fill="none"><path d="M12 27C12 19.3 17.4 13 24 13C30.6 13 36 19.3 36 27" stroke="#15804C" stroke-width="4" stroke-linecap="round"/><rect x="9" y="24" width="8" height="13" rx="4" fill="#22C374"/><rect x="31" y="24" width="8" height="13" rx="4" fill="#22C374"/><path d="M20 26V32M24 23V35M28 26V32" stroke="#F26E4B" stroke-width="2.8" stroke-linecap="round"/></svg>`,
    tech_block: `<svg class="tile-art" viewBox="0 0 48 48" fill="none"><path d="M14 33H35C38.8 33 41 30.2 41 26.8C41 23.8 38.9 21.4 36 20.8C35.1 15.8 30.7 12 25.4 12C20.5 12 16.4 15.3 15.2 19.8C11.7 20.3 9 23.2 9 26.7C9 30.2 11.2 33 14 33Z" fill="#C4B5FD"/><circle cx="20" cy="24" r="3" fill="#5B21B6"/><circle cx="30" cy="24" r="3" fill="#5B21B6"/><path d="M23 24H27" stroke="#5B21B6" stroke-width="2.5"/></svg>`,
    en_speak: `<svg class="tile-art" viewBox="0 0 48 48" fill="none"><rect x="18" y="9" width="12" height="20" rx="6" fill="#F472B6"/><path d="M13 24C13 30.1 17.9 35 24 35C30.1 35 35 30.1 35 24" stroke="#BE185D" stroke-width="3.2" stroke-linecap="round"/><path d="M24 35V40M19 40H29" stroke="#BE185D" stroke-width="3.2" stroke-linecap="round"/></svg>`,
    exercise: `<svg class="tile-art" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="18" fill="#BAE6FD"/><path d="M11 25H17L21 15L27 33L31 25H37" stroke="#0369A1" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`
  };

  const ICONS = {
    play: `<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="7 5 19 12 7 19 7 5"/></svg>`,
    pause: `<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1.2"/><rect x="14" y="5" width="4" height="14" rx="1.2"/></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`,
    speaker: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/></svg>`,
    trash: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/></svg>`
  };

  // ---------------- ROADMAP ----------------
  const ROADMAP = [
    {
      id: 'semana1',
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
  ROADMAP.forEach((p) => p.items.forEach((it) => ALL_STEPS.push({ ...it, phaseId: p.id, phaseTitle: p.title })));

  const BLOCKS = [
    { id: 'en_write', title: 'Inglés · Escritura', minutes: 30, kind: 'study', theme: 't-peach', context: 'En turno · 5–8 frases' },
    { id: 'en_listen', title: 'Inglés · Oído EN', minutes: 30, kind: 'study', theme: 't-mint', context: 'En turno · subtítulos EN' },
    { id: 'tech_block', title: 'Estudio Técnico', minutes: 45, kind: 'study', theme: 't-lav', context: 'En turno · Redes / AWS' },
    { id: 'en_speak', title: 'Habla en Voz Alta', minutes: 25, kind: 'study', theme: 't-rose', context: 'Fuera de turno · shadowing' },
    { id: 'exercise', title: 'Ejercicio · Movimiento', minutes: 30, kind: 'exercise', theme: 't-sky', context: 'Opcional · suma a tu camino diario' }
  ];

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

  // ---------------- STATE ----------------
  function dateKeyFrom(d) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }
  function todayKey() { return dateKeyFrom(new Date()); }
  function offsetDateKey(daysAgo) { const d = new Date(); d.setDate(d.getDate() - daysAgo); return dateKeyFrom(d); }

  function freshDaily() {
    const map = {};
    BLOCKS.forEach((b) => { map[b.id] = { remainingSec: b.minutes * 60, done: false, loggedMin: 0 }; });
    return map;
  }

  function defaultState() {
    const today = todayKey();
    return {
      startDate: today,
      weeklyGoalMin: 480,
      streak: 0,
      lastActiveDay: null,
      dayKey: today,
      daily: freshDaily(),
      history: {},
      selectedDayKey: today,
      timerTarget: 'step',
      stepDurationMin: 30,
      stepRemainingSec: 30 * 60,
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
    const def = BLOCKS.find((b) => b.id === s.timerTarget);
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
  function ensureDay(s, key) {
    if (!s.history[key]) s.history[key] = { studyMin: 0, exerciseMin: 0, stepsDone: 0 };
    return s.history[key];
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('ruta_pro_state_v2');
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
        merged.timerRunning = false;
        merged.timerEndTs = null;
      }

      if (merged.timerRunning && merged.timerEndTs) {
        const left = Math.max(0, Math.round((merged.timerEndTs - Date.now()) / 1000));
        setTargetRemaining(merged, left);
        if (left === 0) { merged.timerRunning = false; merged.timerEndTs = null; }
      }
      return merged;
    } catch {
      return defaultState();
    }
  }

  let state = loadState();
  let timerInterval = null;
  function saveState() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {} }

  function getNextStepInfo() {
    for (let i = 0; i < ALL_STEPS.length; i++) {
      if (!state.checkedMilestones[ALL_STEPS[i].id]) return { step: ALL_STEPS[i], index: i + 1, total: ALL_STEPS.length };
    }
    return null;
  }

  function formatMMSS(sec) {
    const s = Math.max(0, Math.floor(sec));
    return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  }

  function vibrate(p = 18) { if (navigator.vibrate) { try { navigator.vibrate(p); } catch {} } }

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

  function addMinutes(kind, mins) {
    if (mins <= 0) return;
    const e = ensureDay(state, todayKey());
    if (kind === 'exercise') e.exerciseMin += mins;
    else e.studyMin += mins;
    registerDailyActivity();
  }

  // ---------------- LIVE PROJECTION & 8-DAY PATH ----------------
  function computeMetrics() {
    const today = todayKey();
    const yest = offsetDateKey(1);

    const days8 = [];
    let weekStudyMin = 0;
    for (let i = 7; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const k = dateKeyFrom(d);
      const h = state.history[k] || { studyMin: 0, exerciseMin: 0, stepsDone: 0 };
      const wk = d.toLocaleDateString('es-MX', { weekday: 'short' }).replace('.', '').slice(0, 3);
      if (i <= 6) weekStudyMin += h.studyMin;
      days8.push({
        key: k,
        isToday: i === 0,
        wk: wk.charAt(0).toUpperCase() + wk.slice(1),
        dayNum: d.getDate(),
        fullDate: d.toLocaleDateString('es-MX', { weekday: 'long', day: 'numeric', month: 'short' }),
        studyMin: h.studyMin,
        exerciseMin: h.exerciseMin,
        stepsDone: h.stepsDone || 0,
        totalMin: h.studyMin + h.exerciseMin
      });
    }

    const todayEntry = state.history[today] || { studyMin: 0, exerciseMin: 0, stepsDone: 0 };
    const yestEntry = state.history[yest] || { studyMin: 0, exerciseMin: 0, stepsDone: 0 };
    const doneSteps = Object.values(state.checkedMilestones).filter(Boolean).length;
    const remainingRatio = Math.max(0, 1 - doneSteps / ALL_STEPS.length);
    const baseMonths = 9.0 * (480 / state.weeklyGoalMin) * remainingRatio;

    const daysElapsed = Math.max(
      1,
      Math.min(7, Math.round((new Date(today + 'T00:00:00') - new Date((state.startDate || today) + 'T00:00:00')) / 86400000) + 1)
    );
    const totalEver = Object.values(state.history).reduce((a, h) => a + (h.studyMin || 0), 0);
    const expectedDaily = state.weeklyGoalMin / 7;

    let projectedMonths = baseMonths;
    let zone = 'ideal';

    if (doneSteps === ALL_STEPS.length) {
      projectedMonths = 0;
      zone = 'ahead';
    } else if (totalEver === 0 && doneSteps === 0) {
      zone = 'start';
    } else {
      const actualDaily = weekStudyMin / daysElapsed;
      const effectiveDaily = Math.max(actualDaily, doneSteps > 0 && weekStudyMin === 0 ? expectedDaily * 0.9 : actualDaily);
      const ratio = Math.min(1.65, Math.max(0.45, effectiveDaily / expectedDaily));
      projectedMonths = baseMonths / ratio;
      zone = ratio >= 1.08 ? 'ahead' : ratio >= 0.85 ? 'ideal' : 'slow';
    }

    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + Math.round(projectedMonths * 30.4));
    const etaDate = projectedMonths === 0
      ? 'Logrado'
      : targetDate.toLocaleDateString('es-MX', { month: 'short', year: 'numeric' }).replace('.', '');

    return {
      days8,
      weekStudyMin,
      todayMin: todayEntry.studyMin + todayEntry.exerciseMin,
      yestMin: yestEntry.studyMin + yestEntry.exerciseMin,
      projectedMonths,
      etaDate: etaDate.charAt(0).toUpperCase() + etaDate.slice(1),
      zone,
      doneSteps
    };
  }

  // ---------------- CONFETTI ----------------
  const canvas = document.getElementById('celebration-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let rafId = null;

  function resizeCanvas() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  function celebrate(count = 40) {
    const colors = ['#22C374', '#F26E4B', '#FFD15C', '#38BDF8', '#A78BFA'];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: canvas.width * (0.25 + Math.random() * 0.5),
        y: canvas.height * 0.30,
        vx: (Math.random() - 0.5) * 9,
        vy: -Math.random() * 8.5 - 2,
        r: 3 + Math.random() * 4,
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
      p.x += p.vx; p.y += p.vy; p.vy += 0.25; p.life -= 0.019;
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

  // ---------------- MANUAL TIMER ----------------
  function commitElapsed() {
    if (!state.timerEndTs) return;
    const left = Math.max(0, Math.round((state.timerEndTs - Date.now()) / 1000));
    const elapsed = Math.max(0, (state.timerStartedRemSec ?? left) - left);
    setTargetRemaining(state, left);
    const mins = Math.floor(elapsed / 60);
    if (mins >= 1) {
      addMinutes(state.timerTarget === 'exercise' ? 'exercise' : 'study', mins);
      if (state.timerTarget !== 'step' && state.daily[state.timerTarget]) {
        state.daily[state.timerTarget].loggedMin = (state.daily[state.timerTarget].loggedMin || 0) + mins;
      }
    }
  }

  function pauseTimer(notify = true) {
    if (state.timerRunning) commitElapsed();
    state.timerRunning = false;
    state.timerEndTs = null;
    clearInterval(timerInterval);
    timerInterval = null;
    saveState();
    vibrate(14);
    renderAll();
    if (notify) showToast('En pausa — tiempo guardado');
  }

  function startTimer(target = state.timerTarget) {
    if (state.timerRunning && state.timerTarget !== target) pauseTimer(false);
    state.timerTarget = target;
    if (target !== 'step' && state.daily[target].done) {
      const def = BLOCKS.find((b) => b.id === target);
      state.daily[target] = { remainingSec: def.minutes * 60, done: false, loggedMin: 0 };
    }
    let rem = getTargetRemaining(state);
    if (rem <= 0) { rem = getTargetTotalSec(state); setTargetRemaining(state, rem); }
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
    showToast('Reloj reiniciado');
  }

  function ensureLoop() {
    clearInterval(timerInterval);
    if (!state.timerRunning || !state.timerEndTs) return;
    timerInterval = setInterval(() => {
      const left = Math.max(0, Math.round((state.timerEndTs - Date.now()) / 1000));
      setTargetRemaining(state, left);
      document.getElementById('timer-display').textContent = formatMMSS(left);
      if (left <= 0) {
        commitElapsed();
        state.timerRunning = false;
        state.timerEndTs = null;
        clearInterval(timerInterval);
        timerInterval = null;
        if (state.timerTarget !== 'step') toggleBlockDone(state.timerTarget, true);
        else { celebrate(45); saveState(); renderAll(); showToast('Sesión sumada a tu camino'); }
      }
    }, 450);
  }

  function toggleBlockDone(blockId, forceDone = null) {
    const def = BLOCKS.find((b) => b.id === blockId);
    const blk = state.daily[blockId];
    if (!def || !blk) return;
    const nextDone = forceDone !== null ? forceDone : !blk.done;
    blk.done = nextDone;

    if (state.timerTarget === blockId && state.timerRunning) {
      commitElapsed();
      state.timerRunning = false;
      state.timerEndTs = null;
      clearInterval(timerInterval);
      timerInterval = null;
    }

    if (nextDone) {
      const missing = Math.max(0, def.minutes - (blk.loggedMin || 0));
      if (missing > 0) { addMinutes(def.kind, missing); blk.loggedMin = def.minutes; }
      blk.remainingSec = 0;
      vibrate([20, 30]);
      celebrate(36);
      showToast(`+${def.minutes} min sumados a tu camino`);
    } else {
      const logged = blk.loggedMin || 0;
      if (logged > 0) {
        const e = ensureDay(state, todayKey());
        if (def.kind === 'exercise') e.exerciseMin = Math.max(0, e.exerciseMin - logged);
        else e.studyMin = Math.max(0, e.studyMin - logged);
      }
      blk.loggedMin = 0;
      blk.remainingSec = def.minutes * 60;
    }

    saveState();
    renderAll();
  }

  function toggleMilestone(id, fromFocus = false) {
    const wasDone = Boolean(state.checkedMilestones[id]);
    state.checkedMilestones[id] = !wasDone;
    const e = ensureDay(state, todayKey());
    if (!wasDone) {
      e.stepsDone = (e.stepsDone || 0) + 1;
      registerDailyActivity();
      vibrate([22, 35]);
      celebrate(50);
      if (fromFocus) {
        if (state.timerTarget === 'step' && state.timerRunning) pauseTimer(false);
        state.stepRemainingSec = state.stepDurationMin * 60;
        const card = document.getElementById('focus-card');
        card.classList.remove('step-swapping');
        void card.offsetWidth;
        card.classList.add('step-swapping');
      }
      showToast('Paso logrado — tu camino avanzó');
    } else {
      e.stepsDone = Math.max(0, (e.stepsDone || 0) - 1);
    }
    saveState();
    renderAll();
  }

  // ---------------- EDGE-TO-EDGE GREEN RIBBON ----------------
  function renderGreenRibbon(metrics) {
    const wrap = document.getElementById('weekly-wave-wrap');
    const days = metrics.days8;
    const w = 400;
    const h = 138;
    const ideal = Math.max(45, Math.round(state.weeklyGoalMin / 6));
    const maxV = Math.max(ideal * 1.45, ...days.map((d) => d.totalMin));

    const ribbonTop = `M 0 36 C 65 24, 120 44, 195 36 C 270 28, 330 22, 400 18 L 400 116 C 320 120, 250 124, 180 120 C 110 116, 55 124, 0 118 Z`;
    const ribbonInner = `M 0 68 C 70 60, 145 78, 225 68 C 300 58, 350 54, 400 50 L 400 116 C 320 120, 250 124, 180 120 C 110 116, 55 124, 0 118 Z`;

    const padX = 24;
    const pts = days.map((d, i) => {
      const x = padX + (i * (w - padX * 2)) / (days.length - 1);
      const ratio = Math.min(1, d.totalMin / maxV);
      const y = 104 - ratio * 68;
      return { x, y, d };
    });

    const polyPoints = pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
    const nodes = pts.map((p) => {
      if (p.d.isToday) {
        return `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="11" fill="#12151B" opacity="0.14" /><circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="6.2" fill="#12151B" />`;
      }
      const isSel = p.d.key === state.selectedDayKey;
      return `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${isSel ? 5.8 : 4.6}" fill="#FFFFFF" stroke="#12151B" stroke-width="2.2" />`;
    }).join('');

    wrap.innerHTML = `
      <svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none">
        <path d="${ribbonTop}" fill="#22C374" />
        <path d="${ribbonInner}" fill="#48D892" opacity="0.65" />
        <polyline points="${polyPoints}" fill="none" stroke="#12151B" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
        ${nodes}
      </svg>
    `;

    document.getElementById('color-segments').innerHTML = days.map((d) => {
      let cls = '';
      if (d.studyMin > 0 && d.exerciseMin > 0) cls = 'c-both';
      else if (d.studyMin >= 30) cls = 'c-study';
      else if (d.totalMin > 0) cls = 'c-low';
      return `<span class="seg-bar ${cls}"></span>`;
    }).join('');

    const row = document.getElementById('week-days-row');
    row.innerHTML = '';
    days.forEach((d) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `day-tick ${d.isToday ? 'is-today' : ''} ${d.key === state.selectedDayKey ? 'is-selected' : ''}`;
      btn.dataset.pickDay = d.key;
      btn.innerHTML = `<span>${d.isToday ? 'Hoy' : d.wk}</span><strong>${d.dayNum}</strong>`;
      row.appendChild(btn);
    });

    const sel = days.find((d) => d.key === state.selectedDayKey) || days[days.length - 1];
    const cap = sel.fullDate.charAt(0).toUpperCase() + sel.fullDate.slice(1);
    const strip = document.getElementById('day-detail-strip');
    if (sel.totalMin === 0 && sel.stepsDone === 0) {
      strip.textContent = `${cap} · sin minutos aún`;
    } else {
      const parts = [];
      if (sel.studyMin) parts.push(`${sel.studyMin}m estudio`);
      if (sel.exerciseMin) parts.push(`${sel.exerciseMin}m ejercicio`);
      if (sel.stepsDone) parts.push(`${sel.stepsDone} paso(s)`);
      strip.textContent = `${cap} · ${parts.join(' · ')}`;
    }

    const etaBadge = document.getElementById('eta-live-badge');
    etaBadge.classList.toggle('is-slow', metrics.zone === 'slow');
    etaBadge.textContent = metrics.projectedMonths === 0 ? 'Meta lograda' : `~${metrics.projectedMonths.toFixed(1)}m (${metrics.etaDate})`;
  }

  // ---------------- RENDER ----------------
  function renderAhora() {
    const m = computeMetrics();
    document.getElementById('streak-count').textContent = state.streak;

    const etaTopDot = document.getElementById('eta-pill-dot');
    etaTopDot.className = `eta-pill-dot ${m.zone === 'slow' ? 'is-slow' : 'is-good'}`;
    document.getElementById('eta-top-text').textContent = m.projectedMonths === 0
      ? 'Meta cumplida'
      : `Meta · ${m.projectedMonths.toFixed(1)} meses`;

    const next = getNextStepInfo();
    const compBtn = document.getElementById('complete-current-step-btn');
    if (next) {
      document.getElementById('focus-step-counter').textContent = `Paso ${next.index} de ${next.total} · ${next.step.phaseTitle.split('·')[0].trim()}`;
      document.getElementById('focus-step-title').textContent = next.step.text;
      document.getElementById('focus-step-note').textContent = next.step.note;
      compBtn.dataset.stepId = next.step.id;
      compBtn.style.display = 'inline-flex';
    } else {
      document.getElementById('focus-step-counter').textContent = 'Plan completado · 27/27';
      document.getElementById('focus-step-title').textContent = 'Llegaste al final de tu mapa';
      document.getElementById('focus-step-note').textContent = 'Sigue sumando minutos diarios de inglés y movimiento.';
      compBtn.style.display = 'none';
    }

    const paceChip = document.getElementById('pace-zone-badge');
    paceChip.classList.toggle('is-slow', m.zone === 'slow');
    if (m.zone === 'ahead') paceChip.textContent = 'Adelantado';
    else if (m.zone === 'slow') paceChip.textContent = 'Ritmo bajo';
    else paceChip.textContent = 'Zona ideal';

    document.getElementById('rhythm-desc').textContent = `Ayer: ${m.yestMin} min · Hoy: ${m.todayMin} min · Semana: ${m.weekStudyMin}/${state.weeklyGoalMin} min`;

    const tBox = document.getElementById('timer-box');
    tBox.classList.toggle('is-running', state.timerRunning);
    document.getElementById('timer-display').textContent = formatMMSS(getTargetRemaining(state));

    const durRow = document.getElementById('duration-pills');
    const tag = document.getElementById('active-session-label');
    if (state.timerTarget === 'step') {
      tag.textContent = 'Paso actual';
      durRow.style.display = 'inline-flex';
      document.querySelectorAll('#duration-pills .dur-btn').forEach((b) => {
        b.classList.toggle('active', Number(b.dataset.min) === state.stepDurationMin);
      });
    } else {
      const def = BLOCKS.find((b) => b.id === state.timerTarget);
      tag.textContent = def ? def.title : 'Bloque';
      durRow.style.display = 'none';
    }

    document.getElementById('timer-toggle-ico').innerHTML = state.timerRunning ? ICONS.pause : ICONS.play;
    document.getElementById('timer-toggle-text').textContent = state.timerRunning
      ? 'Pausar'
      : (getTargetRemaining(state) < getTargetTotalSec(state) ? 'Reanudar' : 'Iniciar');

    renderGreenRibbon(m);

    const doneBlocks = BLOCKS.filter((b) => state.daily[b.id].done).length;
    document.getElementById('today-summary-sub').textContent = `${doneBlocks} de ${BLOCKS.length} hoy`;

    const grid = document.getElementById('daily-blocks-list');
    grid.innerHTML = '';
    BLOCKS.forEach((b) => {
      const st = state.daily[b.id];
      const isRun = state.timerTarget === b.id && state.timerRunning;
      const tile = document.createElement('div');
      tile.className = `playful-tile ${b.theme} ${st.done ? 'is-done' : ''} ${isRun ? 'is-running' : ''}`;
      tile.innerHTML = `
        <div class="tile-top">
          ${TILE_ART[b.id] || ''}
          <button class="tile-check ${st.done ? 'checked' : ''}" data-block-check="${b.id}" type="button" aria-label="Completar ${b.title}">
            ${ICONS.check}
          </button>
        </div>
        <h3 class="tile-title">${b.title}</h3>
        <div class="tile-bottom">
          <span class="tile-mins">${st.done ? 'Listo' : `${Math.ceil(st.remainingSec / 60)} min`}</span>
          <button class="tile-go-btn ${isRun ? 'running' : ''}" data-block-start="${b.id}" type="button">
            ${st.done ? 'Repetir' : isRun ? 'Pausar' : 'Iniciar'}
          </button>
        </div>
      `;
      grid.appendChild(tile);
    });
  }

  function renderMapa() {
    const m = computeMetrics();
    const pct = Math.round((m.doneSteps / ALL_STEPS.length) * 100);
    const next = getNextStepInfo();
    const nextId = next ? next.step.id : null;

    document.getElementById('map-total-pct').textContent = `${pct}%`;
    document.getElementById('map-total-bar').style.width = `${pct}%`;
    document.getElementById('map-total-counts').textContent = `${m.doneSteps} de ${ALL_STEPS.length} pasos · Proyección actual: ~${m.projectedMonths.toFixed(1)} meses (${m.etaDate})`;

    const container = document.getElementById('roadmap-container');
    container.innerHTML = '';
    let n = 0;
    ROADMAP.forEach((p) => {
      const pDone = p.items.filter((i) => state.checkedMilestones[i.id]).length;
      const collapsed = Boolean(state.collapsedPhases[p.id]);
      const card = document.createElement('div');
      card.className = `phase-card ${collapsed ? 'collapsed' : ''}`;
      const rows = p.items.map((it) => {
        n += 1;
        const done = Boolean(state.checkedMilestones[it.id]);
        const isNext = it.id === nextId;
        return `
          <div class="milestone-row ${done ? 'done' : ''} ${isNext ? 'is-next' : ''}" data-ms-id="${it.id}">
            <span class="tile-check ${done ? 'checked' : ''}">${ICONS.check}</span>
            <div>
              <span class="ms-num">${isNext ? `PASO ${n} · SIGUIENTE` : `PASO ${n}`}</span>
              <span class="ms-text">${it.text}</span>
            </div>
          </div>
        `;
      }).join('');
      card.innerHTML = `
        <button class="phase-header" data-phase-toggle="${p.id}" type="button">
          <div><h3 class="phase-title">${p.title}</h3><p class="phase-sub">${p.sub}</p></div>
          <span class="phase-count ${pDone === p.items.length ? 'all-done' : ''}">${pDone}/${p.items.length}</span>
        </button>
        <div class="phase-body">${rows}</div>
      `;
      container.appendChild(card);
    });
  }

  function renderIngles() {
    const p = ENGLISH_PROMPTS[state.promptIdx % ENGLISH_PROMPTS.length];
    document.getElementById('daily-english-prompt').textContent = p.q;
    document.getElementById('daily-english-tip').textContent = p.tip;
    document.getElementById('sentences-count').textContent = `${state.sentences.length} guardadas`;

    const list = document.getElementById('sentences-list');
    list.innerHTML = '';
    if (!state.sentences.length) {
      list.innerHTML = `<div class="soft-card"><p class="muted-sm">Escribe tu primera frase arriba para leerla en voz alta al salir.</p></div>`;
    } else {
      state.sentences.slice(0, 15).forEach((s) => {
        const div = document.createElement('div');
        div.className = 'sentence-card';
        div.innerHTML = `
          <div><p class="sentence-text"></p><p class="sentence-date">${s.date}</p></div>
          <div class="sentence-btns">
            <button class="mini-round" data-speak="${encodeURIComponent(s.text)}" type="button">${ICONS.speaker}</button>
            <button class="mini-round" data-del-sent="${s.id}" type="button">${ICONS.trash}</button>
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

  function buildGCalLink(b, hhmm) {
    const [hh, mm] = hhmm.split(':').map(Number);
    const start = new Date(); start.setHours(hh, mm, 0, 0);
    if (start < new Date()) start.setDate(start.getDate() + 1);
    const end = new Date(start.getTime() + b.minutes * 60000);
    const fmt = (d) => `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}T${String(d.getHours()).padStart(2, '0')}${String(d.getMinutes()).padStart(2, '0')}00`;
    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: `${b.title} · Pulso`,
      details: `${b.context}. Abre Pulso e inicia tu reloj solo cuando ya puedas sentarte.`,
      dates: `${fmt(start)}/${fmt(end)}`,
      recur: 'RRULE:FREQ=WEEKLY;BYDAY=MO,TU,WE,TH,FR'
    });
    return `https://calendar.google.com/calendar/render?${params.toString()}`;
  }

  function renderAvisos() {
    document.querySelectorAll('.seg-btn').forEach((b) => b.classList.toggle('active', b.dataset.preset === state.preset));
    document.querySelectorAll('#weekly-goal-pills .dur-btn').forEach((b) => b.classList.toggle('active', Number(b.dataset.goal) === state.weeklyGoalMin));

    const wrap = document.getElementById('schedule-editors');
    wrap.innerHTML = '';
    BLOCKS.filter((b) => b.kind === 'study').forEach((b) => {
      const val = state.schedule[b.id] || '09:00';
      const row = document.createElement('div');
      row.className = 'schedule-row';
      row.innerHTML = `
        <div><label for="t-${b.id}">${b.title}</label><small>${b.minutes} min · L–V</small></div>
        <div class="sched-right">
          <input class="time-input" type="time" id="t-${b.id}" data-sched-id="${b.id}" value="${val}" />
          <a class="gcal-mini" href="${buildGCalLink(b, val)}" target="_blank" rel="noopener">+ GCal</a>
        </div>
      `;
      wrap.appendChild(row);
    });
  }

  function renderAll() { renderAhora(); renderMapa(); renderIngles(); renderAvisos(); }

  function downloadICS() {
    const now = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    const stamp = `${now.getUTCFullYear()}${pad(now.getUTCMonth() + 1)}${pad(now.getUTCDate())}T${pad(now.getUTCHours())}${pad(now.getUTCMinutes())}${pad(now.getUTCSeconds())}Z`;
    const events = BLOCKS.filter((b) => b.kind === 'study').map((b) => {
      const [hh, mm] = (state.schedule[b.id] || '09:00').split(':').map(Number);
      const start = new Date(); start.setHours(hh, mm, 0, 0);
      if (start < now) start.setDate(start.getDate() + 1);
      const end = new Date(start.getTime() + b.minutes * 60000);
      const f = (d) => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;
      return ['BEGIN:VEVENT', `UID:pulso-${b.id}-${Date.now()}@pulso.local`, `DTSTAMP:${stamp}`, `DTSTART:${f(start)}`, `DTEND:${f(end)}`, 'RRULE:FREQ=WEEKLY;BYDAY=MO,TU,WE,TH,FR', `SUMMARY:${b.title} (Pulso)`, `DESCRIPTION:${b.context}`, 'BEGIN:VALARM', 'TRIGGER:-PT5M', 'ACTION:DISPLAY', `DESCRIPTION:${b.title}`, 'END:VALARM', 'END:VEVENT'].join('\r\n');
    }).join('\r\n');
    const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Pulso//ES', 'CALSCALE:GREGORIAN', events, 'END:VCALENDAR'].join('\r\n');
    const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
    const a = document.createElement('a'); a.href = url; a.download = 'recordatorios-pulso.ics'; a.click();
    URL.revokeObjectURL(url);
    showToast('Recordatorios descargados');
  }

  function speakEnglish(text) {
    if (!text || !text.trim()) return showToast('Escribe una frase primero');
    if (!('speechSynthesis' in window)) return showToast('Audio no disponible');
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text.trim()); u.lang = 'en-US'; u.rate = 0.9;
    window.speechSynthesis.speak(u);
  }

  function switchTab(id) {
    document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
    document.getElementById(`view-${id}`).classList.add('active');
    document.querySelectorAll('.tab-btn').forEach((b) => b.classList.toggle('active', b.dataset.tab === id));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ---------------- EVENTS ----------------
  document.getElementById('sky-mode-btn').addEventListener('click', () => {
    skyModeIdx = (skyModeIdx + 1) % SKY_MODES.length;
    vibrate(10);
    updateSkyScene();
  });

  document.querySelectorAll('.tab-btn').forEach((b) => b.addEventListener('click', () => { vibrate(10); switchTab(b.dataset.tab); }));
  document.getElementById('timer-toggle-btn').addEventListener('click', () => { if (state.timerRunning) pauseTimer(true); else startTimer(state.timerTarget); });
  document.getElementById('timer-reset-btn').addEventListener('click', resetTimer);
  document.getElementById('complete-current-step-btn').addEventListener('click', (e) => { if (e.currentTarget.dataset.stepId) toggleMilestone(e.currentTarget.dataset.stepId, true); });

  document.getElementById('duration-pills').addEventListener('click', (e) => {
    const btn = e.target.closest('.dur-btn');
    if (!btn) return;
    if (state.timerRunning) pauseTimer(false);
    state.timerTarget = 'step';
    state.stepDurationMin = Number(btn.dataset.min);
    state.stepRemainingSec = state.stepDurationMin * 60;
    saveState();
    renderAhora();
  });

  document.getElementById('weekly-goal-pills').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-goal]');
    if (!btn) return;
    state.weeklyGoalMin = Number(btn.dataset.goal);
    saveState();
    renderAll();
    showToast(`Meta semanal: ${state.weeklyGoalMin / 60} horas`);
  });

  document.addEventListener('click', (e) => {
    const goto = e.target.closest('[data-goto]'); if (goto) { switchTab(goto.dataset.goto); return; }
    const pick = e.target.closest('[data-pick-day]'); if (pick) { state.selectedDayKey = pick.dataset.pickDay; renderAhora(); return; }
    const bc = e.target.closest('[data-block-check]'); if (bc) { toggleBlockDone(bc.dataset.blockCheck); return; }
    const bs = e.target.closest('[data-block-start]');
    if (bs) {
      const id = bs.dataset.blockStart;
      if (state.timerTarget === id && state.timerRunning) pauseTimer(true);
      else { startTimer(id); window.scrollTo({ top: 0, behavior: 'smooth' }); }
      return;
    }
    const pt = e.target.closest('[data-phase-toggle]'); if (pt) { state.collapsedPhases[pt.dataset.phaseToggle] = !state.collapsedPhases[pt.dataset.phaseToggle]; saveState(); renderMapa(); return; }
    const ms = e.target.closest('[data-ms-id]'); if (ms) { toggleMilestone(ms.dataset.msId, false); return; }
    const spk = e.target.closest('[data-speak]'); if (spk) { speakEnglish(decodeURIComponent(spk.dataset.speak)); return; }
    const del = e.target.closest('[data-del-sent]'); if (del) { state.sentences = state.sentences.filter((s) => s.id !== del.dataset.delSent); saveState(); renderIngles(); return; }
    const pr = e.target.closest('[data-preset]'); if (pr) { state.preset = pr.dataset.preset; state.schedule = { ...SHIFT_PRESETS[state.preset] }; saveState(); renderAvisos(); showToast('Horarios ajustados'); }
  });

  document.getElementById('new-prompt-btn').addEventListener('click', () => { state.promptIdx = (state.promptIdx + 1) % ENGLISH_PROMPTS.length; saveState(); renderIngles(); });
  document.getElementById('save-sentence-btn').addEventListener('click', () => {
    const inp = document.getElementById('english-input');
    const txt = inp.value.trim();
    if (!txt) return showToast('Escribe una frase primero');
    state.sentences.unshift({ id: String(Date.now()), text: txt, date: new Date().toLocaleDateString('es-MX', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) });
    registerDailyActivity(); inp.value = ''; celebrate(26); saveState(); renderAll(); showToast('Frase guardada');
  });
  document.getElementById('speak-draft-btn').addEventListener('click', () => speakEnglish(document.getElementById('english-input').value));

  const fcEl = document.getElementById('flashcard');
  fcEl.addEventListener('click', (e) => { if (e.target.closest('#fc-speak-btn')) return; fcEl.classList.toggle('flipped'); });
  document.getElementById('fc-speak-btn').addEventListener('click', (e) => { e.stopPropagation(); const f = FLASHCARDS[state.cardIdx % FLASHCARDS.length]; speakEnglish(`${f.en}. ${f.ex.replace(/"/g, '')}`); });
  document.getElementById('next-card-btn').addEventListener('click', () => { fcEl.classList.remove('flipped'); state.cardIdx = (state.cardIdx + 1) % FLASHCARDS.length; saveState(); renderIngles(); });

  document.getElementById('schedule-editors').addEventListener('change', (e) => {
    const inp = e.target.closest('[data-sched-id]');
    if (!inp) return;
    state.schedule[inp.dataset.schedId] = inp.value; saveState(); renderAvisos();
  });
  document.getElementById('download-ics-btn').addEventListener('click', downloadICS);
  document.getElementById('export-backup-btn').addEventListener('click', () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' }));
    const a = document.createElement('a'); a.href = url; a.download = `respaldo-pulso-${todayKey()}.json`; a.click(); URL.revokeObjectURL(url);
    showToast('Copia guardada');
  });
  document.getElementById('import-backup-input').addEventListener('change', (e) => {
    const f = e.target.files[0]; if (!f) return;
    const r = new FileReader();
    r.onload = () => { try { state = { ...defaultState(), ...JSON.parse(r.result) }; saveState(); renderAll(); celebrate(35); showToast('Respaldo restaurado'); } catch { showToast('Archivo inválido'); } };
    r.readAsText(f);
  });

  if ('serviceWorker' in navigator) {
    let refreshed = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (refreshed) return;
      refreshed = true;
      window.location.reload();
    });
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' })
        .then((reg) => { reg.update().catch(() => {}); })
        .catch(() => {});
    });
  }

  // Boot live sky (minute-by-minute updates + real weather check every 15 min)
  updateSkyScene();
  setInterval(updateSkyScene, 60000);
  fetchLiveWeather();
  setInterval(fetchLiveWeather, 900000);

  ensureLoop();
  renderAll();
})();
