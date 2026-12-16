/* Olho Focado v4.1 — Toolkit Integrado (Easy Peasy, AVRT, REBT/ABCDE, Neurociência & Princípios Bíblicos) */
(function () {
  'use strict';

  const TK_KEY = 'olho_focado_toolkit_v41';

  const DEFAULT_TK = {
    wavesTotal: 0,
    wavesByDate: {},       // { 'YYYY-MM-DD': count }
    zeroPeeksByDate: {},   // { 'YYYY-MM-DD': true/false }
    lowMoodMode: false,
    userProsList: [
      'Nenhuma vantagem real — o prazer sexual é capacidade biológica; a pornografia só entrega uma versão sequestrada e reduzida.'
    ],
    freeProsList: [
      'Paz de consciência e respeito próprio',
      'Sono mais profundo e mente limpa no trabalho',
      'Presença real com família, leitura e oração',
      'Energia recuperada sem ressaca emocional'
    ],
    greatDecisionReasons:
      'Eu decidi que não uso mais pornografia porque sou um Não-Usuário. Ela não resolve meu tédio, meu cansaço nem minha solidão — só cobra juros altos 30 minutos depois.',
    after30MinNotes:
      'Daqui a 30 minutos a onda já teria baixado sozinha. Se eu ceder por segundos de estímulo, vou ficar com ansiedade, peso na consciência, perda de foco e uma fissura ainda maior amanhã.',
    envShieldChecks: {
      notebook_empresa: true,
      dns_roteador: true,
      fim_de_tarde_livro: false,
      sem_celular_banheiro: true,
      alarme_noturno: false
    },
    triggerLogs: [],       // [{ iso, hourBand, place, state }]
    surfingIntensityLogs: [] // [{ iso, before, after, ts }]
  };

  function loadTK() {
    try {
      const raw = localStorage.getItem(TK_KEY);
      if (raw) {
        return Object.assign({}, DEFAULT_TK, JSON.parse(raw));
      }
    } catch (e) {}
    return JSON.parse(JSON.stringify(DEFAULT_TK));
  }

  function saveTK(tk) {
    try {
      localStorage.setItem(TK_KEY, JSON.stringify(tk));
    } catch (e) {}
  }

  function todayISO() {
    const d = new Date();
    return (
      d.getFullYear() +
      '-' +
      String(d.getMonth() + 1).padStart(2, '0') +
      '-' +
      String(d.getDate()).padStart(2, '0')
    );
  }

  function getSelectedDateISO() {
    const inp = document.getElementById('input-target-date');
    return (inp && inp.value) ? inp.value : todayISO();
  }

  function toast(msg, icon) {
    if (typeof window.showToast === 'function') {
      window.showToast(msg, icon || '✦');
    }
  }

  // =========================================================================
  // 1. BANCO DE DADOS DO TOOLKIT (AVRT, MITOS, ABCDE, VERSÍCULOS DE COMBATE)
  // =========================================================================
  const AVRT_EXCUSES = [
    {
      tag: 'Só hoje / última vez',
      counter:
        'A Voz do Vício sempre promete que esta é a "última vez" para desligar seu alarme. O seu Eu real já tomou a Grande Decisão: não existe "última vez" para um Não-Usuário.'
    },
    {
      tag: 'Só uma olhada rápida',
      counter:
        'Não existe "só uma olhada". A primeira miniatura ou espiada injeta dopamina e acorda o Monstro Pequeno por dias. Regra absoluta: ZERO OLHADAS.'
    },
    {
      tag: 'Já estraguei tudo mesmo',
      counter:
        'Isso é o efeito cascata tentando transformar um tropeço em sequência. Um erro de rota não apaga seus dias limpos — corte agora antes de virar o segundo.'
    },
    {
      tag: 'Mereço um alívio agora',
      counter:
        'Estresse e cansaço pedem descanso real (água, ar, livro, sono), não um sequestro químico que daqui a 30 minutos te deixa mais esgotado e ansioso.'
    },
    {
      tag: 'Tédio no PC / fim de tarde',
      counter:
        'Seu cérebro está buscando estímulo fácil porque a tarefa acabou. Feche a tela, levante da cadeira agora e mude o corpo de ambiente por 60 segundos.'
    }
  ];

  const MYTHS_CARDS = [
    {
      myth: '“A pornografia alivia meu estresse e me ajuda a relaxar.”',
      science: 'Dopamina não é relaxamento — é alerta e busca compulsiva. Após o pico artificial, o cortisol sobe e o cansaço piora.',
      verse: 'Mateus 11:28 — O alívio verdadeiro vem de descanso real e entrega, não de escravidão química.'
    },
    {
      myth: '“Só uma espiada sem ir até o fim não faz mal.”',
      science: 'O disparo principal de dopamina acontece na ANTICIPAÇÃO e na busca visual. Olhar reinicia a coceira química por até 72h.',
      verse: 'Salmo 119:37 — “Desvia os meus olhos de coisas sem valor.”'
    },
    {
      myth: '“Se eu não ceder, a vontade vai ficar insuportável para sempre.”',
      science: 'Toda fissura funciona como onda fisiológica: sobe, atinge o pico e cai em 10 a 20 minutos se não for alimentada.',
      verse: '1 Coríntios 10:13 — Nenhuma tentação é permanente ou maior do que o caminho de saída.'
    },
    {
      myth: '“Já tenho esse hábito há anos, nunca vou conseguir mudar.”',
      science: 'Neuroplasticidade funciona nos dois sentidos: cada onda surfada sem agir enfraquece a trilha automática antiga.',
      verse: 'Filipenses 2:13 — Deus age em você dando tanto o desejo quanto a força para agir.'
    },
    {
      myth: '“Se eu tropecei hoje, a semana inteira foi pro lixo.”',
      science: 'Culpa saudável corrige a logística; vergonha destrutiva gera o efeito "já que caí, vou cair mais" para anestesiar a dor.',
      verse: 'Provérbios 24:16 — O justo pode cair, mas torna a se levantar imediatamente.'
    },
    {
      myth: '“Estou abrindo mão de um prazer importante da vida.”',
      science: 'O prazer sexual é uma capacidade biológica preservada; a pornografia entrega apenas uma cópia pixelada que dessensibiliza o cérebro.',
      verse: 'Hebreus 11:25 — Recusar o prazer temporário do pecado preserva a alegria genuína.'
    }
  ];

  const ABCDE_PRESETS = [
    {
      label: '“Eu mereço esse alívio”',
      sit: 'Cansaço ou fim de expediente com tempo livre',
      thought: 'Trabalhei pesado hoje, mereço um alívio rápido agora.',
      emo: 'Cansaço, frustração, urgência',
      resp: 'Eu mereço descanso de verdade (água, livro, sono, paz), não uma armadilha que vai me deixar pior daqui a 30 minutos. Isso é a Voz do Vício, não sou eu.'
    },
    {
      label: '“Não aguento ficar sem”',
      sit: 'Fissura física forte surgindo de repente',
      thought: 'Essa pressão está forte demais, não vou aguentar se não ceder.',
      emo: 'Ansiedade, aperto no peito, inquietação',
      resp: 'É só o Monstro Pequeno fazendo barulho — um desconforto químico que dura 10 a 15 minutos e sempre baixa. Posso observar a onda sem obedecer (1 Cor 10:13).'
    },
    {
      label: '“Só uma olhada não faz mal”',
      sit: 'Em frente à tela no trabalho ou em casa',
      thought: 'Vou só dar uma olhada rápida sem baixar ou ver nada pesado.',
      emo: 'Tédio, curiosidade automática',
      resp: 'Regra Zero Olhadas: uma espiada já injeta dopamina e acorda o ciclo inteiro. Desvio os olhos agora (Salmo 119:37) e saio da frente da tela por 60 segundos.'
    },
    {
      label: '“Já deveria estar livre”',
      sit: 'Após um tropeço ou dia difícil',
      thought: 'Depois de tanto tempo tentando, já deveria estar 100% curado. Acho que estou piorando.',
      emo: 'Desânimo, vergonha, apatia',
      resp: 'Recuperação não é linha reta nem sequência perfeita. O meu patrimônio limpo continua real. Faço o mínimo hoje (3 min de Surfing + 1 oração) sem me atacar.'
    },
    {
      label: '“Já estraguei tudo mesmo”',
      sit: 'Logo após uma queda ou espiada',
      thought: 'Já perdi o dia mesmo, então tanto faz continuar agora.',
      emo: 'Culpa pesada, impulso de anestesia',
      resp: 'Corto a cascata AQUI. Um tropeço é uma falha logística para ajustar, não licença para afundar. Apago o acesso, oro sem me esconder e retomo agora.'
    }
  ];

  const COMBAT_VERSES = [
    {
      state: 'fissura',
      ref: '1 Coríntios 10:13',
      text: 'Não vos sobreveio tentação que não seja comum aos homens. Deus é fiel e não permitirá que sejais tentados além do que podeis suportar; junto com a tentação, providenciará a saída.'
    },
    {
      state: 'fissura',
      ref: 'Mateus 4:4-10',
      text: '“Está escrito...” — Responda à negociação da fissura com decisão firme e imediata, sem dialogar com a proposta.'
    },
    {
      state: 'fissura',
      ref: 'Salmo 119:37',
      text: '“Desvia os meus olhos de coisas sem valor; preserva-me vivo no teu caminho.”'
    },
    {
      state: 'fissura',
      ref: 'Mateus 5:29-30',
      text: 'Se algo está fazendo você tropeçar, corte a rota de acesso sem hesitar — é melhor perder uma conveniência do que perder a paz.'
    },
    {
      state: 'tedio',
      ref: 'Provérbios 22:3',
      text: '“Quem é prudente vê o perigo e se esconde, mas os inexperientes vão em frente e sofrem as consequências.”'
    },
    {
      state: 'tedio',
      ref: 'Hebreus 11:25',
      text: 'Escolher o caminho íntegro em vez de se entregar ao “usufruto temporário do pecado”.'
    },
    {
      state: 'tedio',
      ref: 'Provérbios 27:11',
      text: '“Seja sábio, meu filho, e alegre o meu coração, para que eu possa responder àquele que me desafia.”'
    },
    {
      state: 'desanimo',
      ref: '2 Coríntios 4:18',
      text: 'Mantenha os olhos no que é permanente e invisível (liberdade e integridade), não na distração passageira.'
    },
    {
      state: 'desanimo',
      ref: 'Filipenses 2:13',
      text: '“Pois Deus é quem, segundo o seu bom propósito, produz em vocês tanto o querer como o agir.”'
    },
    {
      state: 'desanimo',
      ref: '1 Tessalonicenses 5:17',
      text: '“Orem constantemente.” — Mesmo nos dias calmos ou cansados, mantenha a linha aberta com uma oração simples.'
    },
    {
      state: 'pos_queda',
      ref: 'Neemias 2:4',
      text: 'No instante da pressão, uma oração relâmpago em pensamento já muda sua postura antes de agir.'
    },
    {
      state: 'pos_queda',
      ref: 'Mateus 14:30',
      text: '“Senhor, salva-me!” — Não espere estar “merecendo” para orar; peça socorro na hora.'
    }
  ];

  // =========================================================================
  // 2. RENDERIZADORES PRINCIPAIS
  // =========================================================================
  function renderToolkitHome() {
    const tk = loadTK();
    const iso = getSelectedDateISO();

    // Ondas vencidas
    const todayWaves = tk.wavesByDate[iso] || 0;
    const elToday = document.getElementById('tk-waves-today');
    const elTotal = document.getElementById('tk-waves-total');
    if (elToday) elToday.textContent = String(todayWaves);
    if (elTotal) elTotal.textContent = String(tk.wavesTotal || 0);

    // Zero Olhadas check
    const chkZero = document.getElementById('chk-zero-peeks-day');
    if (chkZero) {
      chkZero.checked = Boolean(tk.zeroPeeksByDate[iso]);
    }

    // Modo Baixo Ânimo
    const chkLow = document.getElementById('chk-low-mood-mode');
    if (chkLow) chkLow.checked = Boolean(tk.lowMoodMode);
    document.body.classList.toggle('low-mood-mode', Boolean(tk.lowMoodMode));
    const lowBadge = document.getElementById('low-mood-status-hint');
    if (lowBadge) {
      lowBadge.textContent = tk.lowMoodMode
        ? '🌙 Modo Baixo Ânimo ativo: meta reduzida para Surfing 3m + 1 frase/oração + Zero Olhadas.'
        : '⚡ Dia Normal: meta completa (Surfing 10-15m + RPD + Diário).';
    }

    // Grande Decisão
    const txtDecision = document.getElementById('input-great-decision');
    if (txtDecision && document.activeElement !== txtDecision) {
      txtDecision.value = tk.greatDecisionReasons || DEFAULT_TK.greatDecisionReasons;
    }
  }

  function renderCap10Table(targetUserId, targetFreeId) {
    const tk = loadTK();
    const uBox = document.getElementById(targetUserId);
    const fBox = document.getElementById(targetFreeId);
    if (uBox) {
      uBox.innerHTML = tk.userProsList
        .map(
          (item, i) =>
            '<li class="flex items-start justify-between gap-2 bg-[#FFF8F6] border border-[#E8C5BF] rounded px-2 py-1.5 text-[11px] text-[#231F1A]">' +
            '<span>✕ ' +
            escapeHtml(item) +
            '</span>' +
            (targetUserId === 'cap10-user-list'
              ? '<button type="button" data-del-u="' + i + '" class="text-[#B83B2A] font-bold shrink-0">×</button>'
              : '') +
            '</li>'
        )
        .join('');
    }
    if (fBox) {
      fBox.innerHTML = tk.freeProsList
        .map(
          (item, i) =>
            '<li class="flex items-start justify-between gap-2 bg-[#EAF3EE] border border-[#B7D7C5] rounded px-2 py-1.5 text-[11px] text-[#16291E]">' +
            '<span>✓ ' +
            escapeHtml(item) +
            '</span>' +
            (targetFreeId === 'cap10-free-list'
              ? '<button type="button" data-del-f="' + i + '" class="text-[#2D6A4F] font-bold shrink-0">×</button>'
              : '') +
            '</li>'
        )
        .join('');
    }
  }

  function renderMythsGrid() {
    const box = document.getElementById('tk-myths-grid');
    if (!box) return;
    box.innerHTML = MYTHS_CARDS.map((c, idx) => {
      return (
        '<button type="button" data-myth-idx="' +
        idx +
        '" class="tk-myth-card text-left p-3 rounded-xl border border-[#C9B99B] bg-[#FFFDF9] hover:border-[#7A5C32] transition shadow-sm flex flex-col justify-between min-h-[120px]">' +
        '<div>' +
        '<span class="tk-myth-badge inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#FBEAE8] text-[#B83B2A] mb-1.5">Mito · Toque para virar</span>' +
        '<p class="tk-myth-front text-xs font-bold text-[#231F1A] leading-snug">' +
        escapeHtml(c.myth) +
        '</p>' +
        '<div class="tk-myth-back hidden space-y-1.5">' +
        '<p class="text-[11px] text-[#231F1A] leading-snug"><strong>Realidade:</strong> ' +
        escapeHtml(c.science) +
        '</p>' +
        '<p class="text-[11px] font-semibold text-[#2D6A4F] leading-snug">📖 ' +
        escapeHtml(c.verse) +
        '</p>' +
        '</div>' +
        '</div>' +
        '</button>'
      );
    }).join('');

    box.querySelectorAll('.tk-myth-card').forEach(function (card) {
      card.addEventListener('click', function () {
        const front = card.querySelector('.tk-myth-front');
        const back = card.querySelector('.tk-myth-back');
        const badge = card.querySelector('.tk-myth-badge');
        const showingBack = !back.classList.contains('hidden');
        if (showingBack) {
          back.classList.add('hidden');
          front.classList.remove('hidden');
          badge.textContent = 'Mito · Toque para virar';
          badge.className = 'tk-myth-badge inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#FBEAE8] text-[#B83B2A] mb-1.5';
          card.classList.remove('bg-[#EAF3EE]', 'border-[#2D6A4F]');
        } else {
          front.classList.add('hidden');
          back.classList.remove('hidden');
          badge.textContent = '✓ Realidade Desmascarada';
          badge.className = 'tk-myth-badge inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#2D6A4F] text-white mb-1.5';
          card.classList.add('bg-[#EAF3EE]', 'border-[#2D6A4F]');
        }
      });
    });
  }

  function renderCombatVerses(filterState) {
    const box = document.getElementById('tk-combat-verses-list');
    if (!box) return;
    const list =
      !filterState || filterState === 'all'
        ? COMBAT_VERSES
        : COMBAT_VERSES.filter((v) => v.state === filterState);

    const stateLabels = {
      fissura: 'Fissura Forte',
      tedio: 'Tédio',
      desanimo: 'Desânimo',
      pos_queda: 'Pós-Queda'
    };

    box.innerHTML = list
      .map(
        (v) =>
          '<div class="parchment-panel p-2.5 space-y-1 flex flex-col justify-between">' +
          '<div class="flex items-center justify-between gap-2">' +
          '<span class="font-bold text-xs text-[#7A5C32]">' +
          escapeHtml(v.ref) +
          '</span>' +
          '<span class="text-[10px] font-bold px-2 py-0.5 rounded bg-[#EFE9DC] text-[#5A5246]">' +
          (stateLabels[v.state] || v.state) +
          '</span>' +
          '</div>' +
          '<p class="text-[11px] text-[#231F1A] leading-relaxed">' +
          escapeHtml(v.text) +
          '</p>' +
          '</div>'
      )
      .join('');
  }

  function renderEnvShield() {
    const tk = loadTK();
    document.querySelectorAll('.tk-env-chk').forEach(function (chk) {
      const k = chk.getAttribute('data-env-key');
      chk.checked = Boolean(tk.envShieldChecks && tk.envShieldChecks[k]);
    });
  }

  function renderTriggerSummary() {
    const tk = loadTK();
    const box = document.getElementById('tk-trigger-summary');
    if (!box) return;
    const logs = tk.triggerLogs || [];
    if (logs.length === 0) {
      box.innerHTML =
        '<span class="text-[11px] text-[#5A5246]">Registre nos botões acima para ver seus horários e locais mais críticos.</span>';
      return;
    }
    const countBy = (key) => {
      const map = {};
      logs.forEach((l) => {
        const val = l[key];
        if (val) map[val] = (map[val] || 0) + 1;
      });
      return Object.entries(map).sort((a, b) => b[1] - a[1]);
    };
    const topHours = countBy('hourBand').slice(0, 2);
    const topPlaces = countBy('place').slice(0, 2);
    const topStates = countBy('state').slice(0, 2);

    box.innerHTML =
      '<div class="flex flex-wrap gap-1.5 text-[11px]">' +
      topHours.map(([k, n]) => '<span class="px-2 py-0.5 rounded bg-[#FFF8E7] border border-[#D99B26] font-bold text-[#7A5C32]">🕒 ' + escapeHtml(k) + ' (' + n + '×)</span>').join('') +
      topPlaces.map(([k, n]) => '<span class="px-2 py-0.5 rounded bg-[#EFE9DC] border border-[#C9B99B] font-bold text-[#231F1A]">📍 ' + escapeHtml(k) + ' (' + n + '×)</span>').join('') +
      topStates.map(([k, n]) => '<span class="px-2 py-0.5 rounded bg-[#FBEAE8] border border-[#E8C5BF] font-bold text-[#B83B2A]">⚡ ' + escapeHtml(k) + ' (' + n + '×)</span>').join('') +
      '</div>';
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // =========================================================================
  // 3. INICIALIZAÇÃO DE EVENTOS
  // =========================================================================
  document.addEventListener('DOMContentLoaded', function () {
    // --- Ondas Vencidas ---
    const btnAddWave = document.getElementById('btn-tk-add-wave');
    function recordWaveVictory() {
      const tk = loadTK();
      const iso = getSelectedDateISO();
      tk.wavesTotal = (tk.wavesTotal || 0) + 1;
      tk.wavesByDate[iso] = (tk.wavesByDate[iso] || 0) + 1;
      saveTK(tk);
      renderToolkitHome();
      toast('🌊 Onda vencida registrada! (+1 treino ativo do cérebro)', '🏆');
    }
    if (btnAddWave) btnAddWave.addEventListener('click', recordWaveVictory);

    // --- Regra Zero Olhadas ---
    const chkZero = document.getElementById('chk-zero-peeks-day');
    if (chkZero) {
      chkZero.addEventListener('change', function () {
        const tk = loadTK();
        tk.zeroPeeksByDate[getSelectedDateISO()] = chkZero.checked;
        saveTK(tk);
        toast(chkZero.checked ? '👁 Regra Zero Olhadas mantida hoje!' : 'Check Zero Olhadas desmarcado.', '👁');
      });
    }

    // --- Chave Dia Normal / Modo Baixo Ânimo ---
    const chkLow = document.getElementById('chk-low-mood-mode');
    if (chkLow) {
      chkLow.addEventListener('change', function () {
        const tk = loadTK();
        tk.lowMoodMode = chkLow.checked;
        saveTK(tk);
        renderToolkitHome();
        // Also pre-select 3 min Surfing when entering Low Mood Mode
        if (chkLow.checked) {
          const sel = document.getElementById('select-surfing-duration');
          if (sel) {
            sel.value = '3';
            sel.dispatchEvent(new Event('change'));
          }
        }
        toast(chkLow.checked ? '🌙 Modo Baixo Ânimo ativo (rotina mínima realista).' : '⚡ Dia Normal restaurado.', '🌙');
      });
    }

    // Sync toolkit home on date changes
    const dateInp = document.getElementById('input-target-date');
    if (dateInp) dateInp.addEventListener('change', renderToolkitHome);
    const btnToday = document.getElementById('btn-return-today');
    if (btnToday) btnToday.addEventListener('click', function () { setTimeout(renderToolkitHome, 50); });

    // --- Minha Grande Decisão (Não-Usuário) ---
    const btnSaveDecision = document.getElementById('btn-save-great-decision');
    if (btnSaveDecision) {
      btnSaveDecision.addEventListener('click', function () {
        const tk = loadTK();
        const val = (document.getElementById('input-great-decision') || {}).value || '';
        tk.greatDecisionReasons = val.trim() || DEFAULT_TK.greatDecisionReasons;
        saveTK(tk);
        toast('Grande Decisão salva!', '🛡');
      });
    }

    // --- Medidor Antes e Depois (1-10) no Surfing ---
    const rngBefore = document.getElementById('rng-surf-before');
    const lblBefore = document.getElementById('lbl-surf-before');
    const rngAfter = document.getElementById('rng-surf-after');
    const lblAfter = document.getElementById('lbl-surf-after');
    const btnCalcDrop = document.getElementById('btn-calc-surf-drop');
    const dropResult = document.getElementById('surf-drop-result');

    if (rngBefore && lblBefore) {
      rngBefore.addEventListener('input', function () { lblBefore.textContent = rngBefore.value + '/10'; });
    }
    if (rngAfter && lblAfter) {
      rngAfter.addEventListener('input', function () { lblAfter.textContent = rngAfter.value + '/10'; });
    }
    if (btnCalcDrop && dropResult) {
      btnCalcDrop.addEventListener('click', function () {
        const b = Number(rngBefore ? rngBefore.value : 7);
        const a = Number(rngAfter ? rngAfter.value : 3);
        const diff = b - a;
        const tk = loadTK();
        tk.surfingIntensityLogs.unshift({ iso: todayISO(), before: b, after: a, ts: Date.now() });
        tk.surfingIntensityLogs = tk.surfingIntensityLogs.slice(0, 60);
        saveTK(tk);
        dropResult.classList.remove('hidden');
        if (diff > 0) {
          dropResult.textContent = '✓ Onda surfada: ' + b + '/10 → ' + a + '/10 (caiu ' + diff + ' pontos sem você ceder!).';
        } else {
          dropResult.textContent = 'Registro salvo (' + b + '/10 → ' + a + '/10). Mesmo estável, você não obedeceu ao impulso!';
        }
        recordWaveVictory();
      });
    }

    // --- RPD Rápido / ABCDE (Crenças Clicáveis) ---
    const abcdBox = document.getElementById('tk-rpd-presets-box');
    if (abcdBox) {
      abcdBox.innerHTML = ABCDE_PRESETS.map(
        (p, idx) =>
          '<button type="button" data-rpd-preset="' +
          idx +
          '" class="px-2 py-1 rounded-full border border-[#C9B99B] bg-[#FFFDF9] hover:bg-[#1E4E8C] hover:text-white text-[11px] font-semibold text-[#231F1A] transition">' +
          escapeHtml(p.label) +
          '</button>'
      ).join('');
      abcdBox.querySelectorAll('[data-rpd-preset]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const p = ABCDE_PRESETS[Number(btn.getAttribute('data-rpd-preset'))];
          if (!p) return;
          const sit = document.getElementById('rpd-situacao');
          const tho = document.getElementById('rpd-pensamentos');
          const emo = document.getElementById('rpd-emocoes');
          const res = document.getElementById('rpd-resposta');
          if (sit && !sit.value.trim()) sit.value = p.sit;
          if (tho) tho.value = p.thought;
          if (emo && !emo.value.trim()) emo.value = p.emo;
          if (res) res.value = p.resp;
          toast('RPD preenchido! Ajuste se quiser e clique em Salvar RPD.', '⚡');
        });
      });
    }

    // --- Mapa de Gatilhos em 3 Cliques (no Diário) ---
    let selHour = '15h–18h';
    let selPlace = 'Trabalho (PC)';
    let selState = 'Tédio';

    function bindTagGroup(selector, setter) {
      document.querySelectorAll(selector).forEach(function (btn) {
        btn.addEventListener('click', function () {
          document.querySelectorAll(selector).forEach((b) => b.classList.remove('bg-[#2D6A4F]', 'text-white', 'border-[#2D6A4F]'));
          btn.classList.add('bg-[#2D6A4F]', 'text-white', 'border-[#2D6A4F]');
          setter(btn.getAttribute('data-val'));
        });
      });
    }
    bindTagGroup('.tk-trg-hour', (v) => (selHour = v));
    bindTagGroup('.tk-trg-place', (v) => (selPlace = v));
    bindTagGroup('.tk-trg-state', (v) => (selState = v));

    const btnSaveTrigger = document.getElementById('btn-tk-save-trigger');
    if (btnSaveTrigger) {
      btnSaveTrigger.addEventListener('click', function () {
        const tk = loadTK();
        tk.triggerLogs.unshift({ iso: todayISO(), hourBand: selHour, place: selPlace, state: selState });
        tk.triggerLogs = tk.triggerLogs.slice(0, 120);
        saveTK(tk);
        renderTriggerSummary();
        // Append nicely into journal textarea too so it stays in backups
        const ta = document.getElementById('textarea-journal-note');
        if (ta) {
          const line = '[Gatilho: ' + selHour + ' · ' + selPlace + ' · ' + selState + ']';
          ta.value = ta.value ? ta.value + '\n' + line : line;
        }
        toast('Gatilho mapeado: ' + selHour + ' · ' + selPlace + ' (' + selState + ')', '📍');
      });
    }

    // --- Tabela Cap. 10 (Caderno & SOS) ---
    const btnAddFree = document.getElementById('btn-cap10-add-free');
    if (btnAddFree) {
      btnAddFree.addEventListener('click', function () {
        const inp = document.getElementById('input-cap10-free');
        const val = inp ? inp.value.trim() : '';
        if (!val) return;
        const tk = loadTK();
        tk.freeProsList.push(val);
        saveTK(tk);
        inp.value = '';
        renderCap10Table('cap10-user-list', 'cap10-free-list');
        renderCap10Table('sos-cap10-user-list', 'sos-cap10-free-list');
      });
    }
    document.addEventListener('click', function (e) {
      const du = e.target.getAttribute('data-del-u');
      const df = e.target.getAttribute('data-del-f');
      if (du !== null) {
        const tk = loadTK();
        tk.userProsList.splice(Number(du), 1);
        saveTK(tk);
        renderCap10Table('cap10-user-list', 'cap10-free-list');
      } else if (df !== null) {
        const tk = loadTK();
        tk.freeProsList.splice(Number(df), 1);
        saveTK(tk);
        renderCap10Table('cap10-user-list', 'cap10-free-list');
      }
    });

    // --- Versículos de Combate (Filtro por Estado) ---
    document.querySelectorAll('.tk-verse-filter-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('.tk-verse-filter-btn').forEach(function (b) {
          b.className = 'tk-verse-filter-btn px-2.5 py-1 rounded text-xs font-semibold border border-[#C9B99B] bg-[#FFFDF9] text-[#5A5246]';
        });
        btn.className = 'tk-verse-filter-btn px-2.5 py-1 rounded text-xs font-semibold border border-[#231F1A] bg-[#231F1A] text-[#FAF6EE]';
        renderCombatVerses(btn.getAttribute('data-vfilter'));
      });
    });

    // --- Blindagem do Ambiente (Arrancar o Olho) ---
    document.querySelectorAll('.tk-env-chk').forEach(function (chk) {
      chk.addEventListener('change', function () {
        const tk = loadTK();
        const k = chk.getAttribute('data-env-key');
        tk.envShieldChecks[k] = chk.checked;
        saveTK(tk);
      });
    });

    // =========================================================================
    // 4. MODAL SOS (VOZ DO VÍCIO + MONSTRO PEQ/GRANDE + 60s + ORAÇÃO 5s + 30 MIN)
    // =========================================================================
    const sosModal = document.getElementById('tk-sos-modal');
    const btnOpenSos = document.getElementById('btn-open-sos-modal');
    const btnOpenSosHome = document.getElementById('btn-open-sos-home');
    const btnCloseSos = document.getElementById('btn-close-sos-modal');

    function openSosModal() {
      const tk = loadTK();
      const txt30 = document.getElementById('input-sos-after30');
      if (txt30) txt30.value = tk.after30MinNotes || DEFAULT_TK.after30MinNotes;
      renderCap10Table('sos-cap10-user-list', 'sos-cap10-free-list');
      if (sosModal) sosModal.classList.remove('hidden');
    }
    if (btnOpenSos) btnOpenSos.addEventListener('click', openSosModal);
    if (btnOpenSosHome) btnOpenSosHome.addEventListener('click', openSosModal);
    if (btnCloseSos) btnCloseSos.addEventListener('click', function () { sosModal.classList.add('hidden'); });

    // AVRT Excuse Tags
    const avrtBox = document.getElementById('sos-avrt-tags');
    const avrtCounterBox = document.getElementById('sos-avrt-counter-box');
    if (avrtBox && avrtCounterBox) {
      avrtBox.innerHTML = AVRT_EXCUSES.map(
        (ex, i) =>
          '<button type="button" data-avrt="' +
          i +
          '" class="px-2.5 py-1 rounded-full border border-[#B83B2A]/40 bg-[#FFF8F6] hover:bg-[#B83B2A] hover:text-white text-[11px] font-bold text-[#B83B2A] transition">' +
          escapeHtml(ex.tag) +
          '</button>'
      ).join('');
      avrtBox.querySelectorAll('[data-avrt]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const item = AVRT_EXCUSES[Number(btn.getAttribute('data-avrt'))];
          avrtCounterBox.classList.remove('hidden');
          avrtCounterBox.innerHTML =
            '<p class="text-xs font-bold text-[#231F1A] mb-1">🎯 Desmonte Direto:</p>' +
            '<p class="text-xs text-[#231F1A] leading-relaxed">' +
            escapeHtml(item.counter) +
            '</p>' +
            '<div class="mt-2 p-2.5 rounded-lg bg-[#B83B2A] text-white text-xs font-bold tracking-wide text-center">' +
            'ISSO É A VOZ DO VÍCIO, NÃO SOU EU. ELA NÃO MOVE MINHAS MÃOS. ZERO OLHADAS. LEVANTE DA CADEIRA AGORA E ORE.' +
            '</div>';
        });
      });
    }

    // Diagnóstico Monstro Pequeno vs. Monstro Grande
    const monsterResp = document.getElementById('sos-monster-response');
    document.querySelectorAll('.btn-sos-monster').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const m = btn.getAttribute('data-monster');
        if (!monsterResp) return;
        monsterResp.classList.remove('hidden');
        if (m === 'small') {
          monsterResp.textContent =
            '🌊 Monstro Pequeno (Desconforto Físico): É só a onda química pedindo estímulo. Não precisa discutir com ela — surfe 10 minutos sem obedecer que ela desce sozinha.';
        } else {
          monsterResp.textContent =
            '🧠 Monstro Grande (Lavagem Cerebral): É a mentira dizendo que você vai "perder algo bom". Olhe para a Tabela Cap. 10: a pornografia entrega zero vantagem real.';
        }
      });
    });

    // Oração Relâmpago (5 segundos)
    const btnFlashPrayer = document.getElementById('btn-sos-flash-prayer');
    const boxFlashPrayer = document.getElementById('sos-flash-prayer-box');
    if (btnFlashPrayer && boxFlashPrayer) {
      btnFlashPrayer.setAttribute('aria-expanded', 'false');
      btnFlashPrayer.addEventListener('click', function () {
        const willShow = boxFlashPrayer.classList.contains('hidden');
        boxFlashPrayer.classList.toggle('hidden', !willShow);
        btnFlashPrayer.setAttribute('aria-expanded', willShow ? 'true' : 'false');
        btnFlashPrayer.textContent = willShow ? '🙏 Ocultar oração' : '🙏 Oração Relâmpago (5s)';
        if (willShow) {
          boxFlashPrayer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          toast('Oração de 5 segundos na tela. Leia devagar, uma vez.', '🙏');
        }
      });
    }

    // Save 30-min aftermath note
    const btnSave30 = document.getElementById('btn-save-sos-after30');
    if (btnSave30) {
      btnSave30.addEventListener('click', function () {
        const tk = loadTK();
        const val = (document.getElementById('input-sos-after30') || {}).value || '';
        tk.after30MinNotes = val.trim() || DEFAULT_TK.after30MinNotes;
        saveTK(tk);
        toast('Texto "Daqui a 30 minutos..." salvo!', '🎬');
      });
    }

    // SOS -> Go Surfing or Record Wave Victory
    const btnSosSurf = document.getElementById('btn-sos-go-surfing');
    if (btnSosSurf) {
      btnSosSurf.addEventListener('click', function () {
        if (sosModal) sosModal.classList.add('hidden');
        if (typeof window.startQuickSurfing === 'function') {
          window.startQuickSurfing(3);
        } else {
          const tabBtn = document.querySelector('[data-tab="tab-surfing"]');
          if (tabBtn) tabBtn.click();
          const sel = document.getElementById('select-surfing-duration');
          if (sel) { sel.value = '3'; sel.dispatchEvent(new Event('change')); }
          const startBtn = document.getElementById('btn-surfing-start');
          if (startBtn) startBtn.click();
        }
      });
    }
    const btnSosWaveWon = document.getElementById('btn-sos-wave-won');
    if (btnSosWaveWon) {
      btnSosWaveWon.addEventListener('click', function () {
        recordWaveVictory();
        if (sosModal) sosModal.classList.add('hidden');
      });
    }

    // =========================================================================
    // 5. MODAL MODO PÓS-TROPEÇO (ANTI-CASCATA)
    // =========================================================================
    const slipModal = document.getElementById('tk-post-slip-modal');
    const btnOpenSlip = document.getElementById('btn-open-post-slip');
    const btnCloseSlip = document.getElementById('btn-close-post-slip');
    const btnSlipToRpd = document.getElementById('btn-post-slip-to-rpd');

    if (btnOpenSlip && slipModal) {
      btnOpenSlip.addEventListener('click', function () { slipModal.classList.remove('hidden'); });
    }
    if (btnCloseSlip && slipModal) {
      btnCloseSlip.addEventListener('click', function () { slipModal.classList.add('hidden'); });
    }
    // Pós-Tropeço após recaída é aberto pelo registro principal, só depois da confirmação.
    if (btnSlipToRpd) {
      btnSlipToRpd.addEventListener('click', function () {
        if (slipModal) slipModal.classList.add('hidden');
        const tabBtn = document.querySelector('[data-tab="tab-surfing"]');
        if (tabBtn) tabBtn.click();
        setTimeout(function () {
          const rpdBtn = document.querySelector('[data-subtab="sub-rpd"]');
          if (rpdBtn) rpdBtn.click();
        }, 80);
      });
    }

    window.refreshOlhoFocadoToolkit = function () {
      renderToolkitHome();
      renderCap10Table('cap10-user-list', 'cap10-free-list');
      renderCap10Table('sos-cap10-user-list', 'sos-cap10-free-list');
      renderEnvShield();
      renderTriggerSummary();
    };

    // Initial renders
    renderToolkitHome();
    renderCap10Table('cap10-user-list', 'cap10-free-list');
    renderMythsGrid();
    renderCombatVerses('all');
    renderEnvShield();
    renderTriggerSummary();
  });
})();
