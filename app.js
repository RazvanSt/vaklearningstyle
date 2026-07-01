/**
 * VAK Learning Styles Self-Assessment Application Logic
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with this program.  If not, see <https://www.gnu.org/licenses/>.
 *
 * Implements:
 * - LocalStorage sync (auto-save, restore, reset)
 * - Light/Dark mode and CSS Variable Theme switcher
 * - Slide-by-slide quiz navigation with smooth micro-interactions
 * - Radial SVG graph rendering and legend item hovers
 * - Tied score resolution for combined learning styles
 */

(function () {
  // --- State Configuration ---
  const state = {
    theme: 'warm-nature',
    mode: 'light',
    lang: 'en',
    currentQuestionIndex: 0,
    answers: Array(30).fill(null),
    optionsOrder: Array(30).fill(null),
    status: 'not_started' // 'not_started', 'in_progress', 'completed'
  };

  // --- Style Descriptions & Recommendations ---
  const PROFILE_DETAILS = {
    'V': {
      title: 'Visual Learner',
      badgeClass: 'badge-visual',
      desc: 'Visual learners absorb information best when it is presented in visual formats. They tend to remember faces rather than names, prefer written instructions over verbal ones, and thrive on charts, maps, diagrams, videos, and slides. They often visualize concepts in their minds to retrieve them later.',
      tips: [
        'Use color-coded highlighters to organize and categorize key information in your notes.',
        'Translate textbook text into mind maps, timelines, flow charts, or sketches.',
        'Write key facts and terms down on physical flashcards to study visually.',
        'Sit near the front of the classroom or meeting room to clearly observe slides and body language.',
        'Seek out videos, animations, and illustrated materials when learning complex subjects.'
      ]
    },
    'A': {
      title: 'Auditory Learner',
      badgeClass: 'badge-auditory',
      desc: 'Auditory learners process information best through listening, speaking, and discussing. They prefer verbal explanations, lectures, and group debates. They easily recall spoken phrases, voices, and musical notes, and they often talk things through to themselves or ask questions to solidify their understanding.',
      tips: [
        'Read your notes, textbook summaries, or key facts aloud to yourself during study.',
        'Discuss new concepts with colleagues, study partners, or try explaining them to someone else.',
        'Record lectures (with permission) or your own voice summaries to listen to while walking/commuting.',
        'Create rhythmic rhymes, songs, or verbal associations to help memorize facts and dates.',
        'Study in a quiet environment and minimize background noise (like TV or music with lyrics).'
      ]
    },
    'K': {
      title: 'Kinaesthetic Learner',
      badgeClass: 'badge-kinaesthetic',
      desc: 'Kinaesthetic learners learn best by doing, touching, and engaging in hands-on activities. They prefer physical practice, experimenting, building models, and role-playing. They remember things they have experienced firsthand, and they often fidget or pace around when thinking or studying.',
      tips: [
        'Incorporate movement: pace around your room while reading notes or listening to audio summaries.',
        'Use hands-on tools like flashcards, whiteboards, or models to keep your hands active.',
        'Take frequent, short breaks (e.g., 5 mins every 25 mins) to stretch, walk, or do quick exercises.',
        'Engage in role-play or simulate practical situations to apply the theory you are studying.',
        'Trace key words with your finger or write them out repeatedly to build muscle memory.'
      ]
    },
    // --- Tie Resolution Profiles ---
    'VA': {
      title: 'Visual-Auditory Learner',
      badgeClass: 'badge-visual',
      desc: 'You have a balanced learning style that combines visual observation with verbal auditory communication. You thrive on video presentations, illustrated lectures, and interactive group discussions backed by clear slides. You benefit equally from seeing diagrams and talking them through.',
      tips: [
        'Highlight your notes with color codes, and read those highlighted sections aloud.',
        'Watch educational videos that explain concepts both visually and with clear commentary.',
        'Draw mind maps and explain the connections aloud to a study partner.',
        'Participate in study groups where you can present slides or write on whiteboards while speaking.'
      ]
    },
    'VK': {
      title: 'Visual-Kinaesthetic Learner',
      badgeClass: 'badge-visual',
      desc: 'You learn best when visual guides are combined with hands-on practice. You excel at building things from diagrams, watching visual tutorials and immediately trying them out, and physically mapping out your thoughts. You benefit from seeing a demonstration before trying it yourself.',
      tips: [
        'Watch visual demonstrations of a skill and immediately replicate it in physical practice.',
        'Sketch diagrams, write on whiteboards, and create physical notes to keep your hands active.',
        'Use color-coded cards or interactive physical sorting boards to organize visual information.',
        'Take active breaks to draw out concepts or build visual models of theories.'
      ]
    },
    'AK': {
      title: 'Auditory-Kinaesthetic Learner',
      badgeClass: 'badge-auditory',
      desc: 'You process information best by talking while doing. You enjoy physical group work, verbal instructions during hands-on exercises, and discussing projects while walking or moving. You benefit from hearing steps described as you perform them.',
      tips: [
        'Pace or move around while reading your notes aloud or listening to audio recordings.',
        'Explain processes verbally to yourself or others while executing the hands-on steps.',
        'Use voice-to-text tools to dictate your ideas while walking around.',
        'Participate in active discussions, debate topics while doing light activities, or practice role-playing.'
      ]
    },
    'VAK': {
      title: 'Multimodal Learner',
      badgeClass: 'badge-kinaesthetic',
      desc: 'You have an exceptionally versatile profile with equal preferences for Visual, Auditory, and Kinaesthetic learning! This is a powerful advantage as you can adapt easily to any educational environment, training course, or lecture style. You absorb information best when you combine all three modes.',
      tips: [
        'Process new topics in three steps: look at diagrams (V), talk about them (A), and write/practice them (K).',
        'Vary your study methods frequently to keep your brain fully engaged and prevent fatigue.',
        'Tailor your strategy to the subject (e.g. use visual maps for history, verbal debates for literature, hands-on practice for sciences).',
        'Take advantage of all learning resources available, including videos, lectures, and lab sheets.'
      ]
    }
  };

  // --- DOM Elements Cache ---
  let dom = {};

  function cacheDom() {
    dom = {
      html: document.documentElement,
      themeSelect: document.getElementById('theme-select'),
      langSelect: document.getElementById('lang-select'),
      modeToggle: document.getElementById('mode-toggle'),
      
      // Screens
      splashScreen: document.getElementById('splash-screen'),
      quizScreen: document.getElementById('quiz-screen'),
      resultsScreen: document.getElementById('results-screen'),
      
      // Buttons
      btnStart: document.getElementById('btn-start'),
      splashBtnGroup: document.getElementById('splash-btn-group'),
      btnPrev: document.getElementById('btn-prev'),
      btnNext: document.getElementById('btn-next'),
      btnPrint: document.getElementById('btn-print'),
      btnShareCard: document.getElementById('btn-share-card'),
      btnReset: document.getElementById('btn-reset'),
      
      // Confirm Modal
      confirmModal: document.getElementById('confirm-modal'),
      modalBtnCancel: document.getElementById('modal-btn-cancel'),
      modalBtnConfirm: document.getElementById('modal-btn-confirm'),
      
      // Quiz UI
      progressText: document.getElementById('progress-text'),
      progressPercent: document.getElementById('progress-percent'),
      progressFill: document.getElementById('progress-fill'),
      questionNumberBadge: document.getElementById('question-number-badge'),
      questionText: document.getElementById('question-text'),
      optionsList: document.getElementById('options-list'),
      quizQuickNav: document.getElementById('quiz-quick-nav'),
      
      // Results UI
      overlayPercentage: document.getElementById('overlay-percentage'),
      overlayLabel: document.getElementById('overlay-label'),
      circleVisual: document.getElementById('circle-visual'),
      circleAuditory: document.getElementById('circle-auditory'),
      circleKinaesthetic: document.getElementById('circle-kinaesthetic'),
      
      countVisual: document.getElementById('count-visual'),
      countAuditory: document.getElementById('count-auditory'),
      countKinaesthetic: document.getElementById('count-kinaesthetic'),
      
      percentVisual: document.getElementById('percent-visual'),
      percentAuditory: document.getElementById('percent-auditory'),
      percentKinaesthetic: document.getElementById('percent-kinaesthetic'),
      
      dominantStyleBadge: document.getElementById('dominant-style-badge'),
      dominantStyleTitle: document.getElementById('dominant-style-title'),
      dominantStyleDesc: document.getElementById('dominant-style-desc'),
      btnSpeak: document.getElementById('btn-speak'),
      tipsList: document.getElementById('tips-list'),
      btnInstall: document.getElementById('btn-install'),
      
      legendItems: document.querySelectorAll('.legend-item')
    };
  }

  // --- LocalStorage Logic ---
  function generateOptionsOrder() {
    state.optionsOrder = window.VAK_QUESTIONS.map(() => {
      const arr = [0, 1, 2];
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      return arr;
    });
  }

  function saveStateToLocalStorage() {
    localStorage.setItem('VAK_assessment_answers', JSON.stringify(state.answers));
    localStorage.setItem('VAK_assessment_current_index', state.currentQuestionIndex);
    localStorage.setItem('VAK_assessment_status', state.status);
    localStorage.setItem('VAK_assessment_theme', state.theme);
    localStorage.setItem('VAK_assessment_mode', state.mode);
    localStorage.setItem('VAK_assessment_options_order', JSON.stringify(state.optionsOrder));
    localStorage.setItem('VAK_assessment_lang', state.lang);
  }

  function loadStateFromLocalStorage() {
    const savedAnswers = localStorage.getItem('VAK_assessment_answers');
    const savedIndex = localStorage.getItem('VAK_assessment_current_index');
    const savedStatus = localStorage.getItem('VAK_assessment_status');
    const savedTheme = localStorage.getItem('VAK_assessment_theme');
    const savedMode = localStorage.getItem('VAK_assessment_mode');
    const savedOptionsOrder = localStorage.getItem('VAK_assessment_options_order');
    const savedLang = localStorage.getItem('VAK_assessment_lang');

    if (savedAnswers) state.answers = JSON.parse(savedAnswers);
    if (savedIndex) state.currentQuestionIndex = parseInt(savedIndex, 10);
    if (savedStatus) state.status = savedStatus;
    if (savedTheme) state.theme = savedTheme;
    if (savedMode) state.mode = savedMode;
    if (savedLang) state.lang = savedLang;

    if (savedOptionsOrder) {
      state.optionsOrder = JSON.parse(savedOptionsOrder);
    } else {
      generateOptionsOrder();
    }
  }

  // --- Theme Management ---
  function applyThemeAndMode() {
    dom.html.setAttribute('data-theme', state.theme);
    dom.html.setAttribute('data-mode', state.mode);
    
    if (dom.themeSelect) dom.themeSelect.value = state.theme;
  }

  function handleThemeChange(e) {
    state.theme = e.target.value;
    applyThemeAndMode();
    saveStateToLocalStorage();
  }

  function handleModeToggle() {
    state.mode = state.mode === 'light' ? 'dark' : 'light';
    applyThemeAndMode();
    saveStateToLocalStorage();
  }

  // --- Screen Navigation ---
  function showScreen(screenId) {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    resetSpeakButtonState();

    [dom.splashScreen, dom.quizScreen, dom.resultsScreen].forEach(screen => {
      if (screen) screen.classList.remove('active');
    });
    
    const targetScreen = document.getElementById(screenId);
    if (targetScreen) targetScreen.classList.add('active');
  }

  // --- Render Splash Screen Buttons ---
  function renderSplashButtons() {
    if (!dom.splashBtnGroup) return;

    dom.splashBtnGroup.innerHTML = '';

    const answersCount = state.answers.filter(a => a !== null).length;
    const dict = window.VAK_TRANSLATIONS[state.lang] || window.VAK_TRANSLATIONS.en;

    if (state.status === 'completed') {
      // Completed, show results & start fresh
      const viewBtn = document.createElement('button');
      viewBtn.className = 'btn btn-primary';
      viewBtn.id = 'btn-view-results';
      viewBtn.innerHTML = `
        ${dict.btnViewResults}
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <line x1="5" y1="12" x2="19" y2="12"></line>
          <polyline points="12 5 19 12 12 19"></polyline>
        </svg>
      `;
      viewBtn.addEventListener('click', () => {
        calculateAndRenderResults();
        showScreen('results-screen');
      });

      const resetBtn = document.createElement('button');
      resetBtn.className = 'btn btn-secondary';
      resetBtn.id = 'btn-fresh-start';
      resetBtn.textContent = dict.btnResetSplash;
      resetBtn.addEventListener('click', () => {
        showConfirmModal(() => {
          resetAssessment();
        });
      });

      dom.splashBtnGroup.appendChild(viewBtn);
      dom.splashBtnGroup.appendChild(resetBtn);
    } else if (state.status === 'in_progress' && answersCount > 0) {
      // In progress, show resume & start fresh
      const resumeBtn = document.createElement('button');
      resumeBtn.className = 'btn btn-primary';
      resumeBtn.id = 'btn-resume';
      resumeBtn.innerHTML = `
        ${dict.btnResume.replace('{num}', state.currentQuestionIndex + 1)}
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="9 18 15 12 9 6"></polyline>
        </svg>
      `;
      resumeBtn.addEventListener('click', () => {
        renderQuestion();
        showScreen('quiz-screen');
      });

      const freshBtn = document.createElement('button');
      freshBtn.className = 'btn btn-secondary';
      freshBtn.id = 'btn-fresh-start';
      freshBtn.textContent = dict.btnFreshStart;
      freshBtn.addEventListener('click', () => {
        showConfirmModal(() => {
          resetAssessmentAndStart();
        });
      });

      dom.splashBtnGroup.appendChild(resumeBtn);
      dom.splashBtnGroup.appendChild(freshBtn);
    } else {
      // Not started
      const startBtn = document.createElement('button');
      startBtn.className = 'btn btn-primary';
      startBtn.id = 'btn-start';
      startBtn.innerHTML = `
        ${dict.btnStart}
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <line x1="5" y1="12" x2="19" y2="12"></line>
          <polyline points="12 5 19 12 12 19"></polyline>
        </svg>
      `;
      startBtn.addEventListener('click', () => {
        state.status = 'in_progress';
        generateOptionsOrder();
        saveStateToLocalStorage();
        renderQuestion();
        showScreen('quiz-screen');
      });
      dom.splashBtnGroup.appendChild(startBtn);
    }
  }

  // --- Reset Procedures ---
  function resetAssessment() {
    state.answers = Array(30).fill(null);
    state.currentQuestionIndex = 0;
    state.status = 'not_started';
    generateOptionsOrder();
    saveStateToLocalStorage();
    renderSplashButtons();
  }

  function resetAssessmentAndStart() {
    state.answers = Array(30).fill(null);
    state.currentQuestionIndex = 0;
    state.status = 'in_progress';
    generateOptionsOrder();
    saveStateToLocalStorage();
    renderQuestion();
    showScreen('quiz-screen');
  }

  function getActiveQuestions() {
    const dict = window.VAK_TRANSLATIONS[state.lang];
    if (dict && dict.questions) return dict.questions;
    return window.VAK_QUESTIONS;
  }

  // --- Quiz Render & Navigation Logic ---
  function renderQuestion() {
    const questionsList = getActiveQuestions();
    const question = questionsList[state.currentQuestionIndex];
    if (!question) return;

    // Badges & Progress Update
    const answeredCount = state.answers.filter(a => a !== null).length;
    const progressPct = Math.round((answeredCount / questionsList.length) * 100);
    const dict = window.VAK_TRANSLATIONS[state.lang] || window.VAK_TRANSLATIONS.en;
    
    if (dom.progressText) {
      dom.progressText.textContent = dict.progressText
        .replace('{num}', state.currentQuestionIndex + 1)
        .replace('{total}', questionsList.length);
    }
    if (dom.progressPercent) dom.progressPercent.textContent = `${progressPct}%`;
    if (dom.progressFill) dom.progressFill.style.width = `${progressPct}%`;
    
    if (dom.questionNumberBadge) {
      const qNumStr = String(state.currentQuestionIndex + 1).padStart(2, '0');
      dom.questionNumberBadge.textContent = `#${qNumStr}`;
    }
    if (dom.questionText) dom.questionText.textContent = question.question;

    // Options Render
    if (dom.optionsList) {
      dom.optionsList.innerHTML = '';
      const order = state.optionsOrder[state.currentQuestionIndex] || [0, 1, 2];
      order.forEach((optIdx, displayIdx) => {
        const opt = question.options[optIdx];
        if (!opt) return;
        const charCode = String.fromCharCode(97 + displayIdx); // a, b, c
        const button = document.createElement('button');
        button.className = 'option-button';
        button.dataset.type = opt.type;
        if (state.answers[state.currentQuestionIndex] === opt.type) {
          button.classList.add('selected');
        }

        button.innerHTML = `
          <span class="option-indicator">${charCode}</span>
          <span>${opt.text}</span>
        `;

        button.addEventListener('click', () => handleOptionSelect(opt.type));
        dom.optionsList.appendChild(button);
      });
    }

    // Quick navigation state
    if (dom.quizQuickNav) {
      dom.quizQuickNav.textContent = `${state.currentQuestionIndex + 1} / ${questionsList.length}`;
    }

    // Buttons Disable/Enable State
    if (dom.btnPrev) dom.btnPrev.disabled = state.currentQuestionIndex === 0;
    if (dom.btnNext) {
      const isSelected = state.answers[state.currentQuestionIndex] !== null;
      dom.btnNext.disabled = !isSelected;
      
      if (state.currentQuestionIndex === questionsList.length - 1) {
        dom.btnNext.innerHTML = `
          ${dict.btnSubmit}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        `;
      } else {
        dom.btnNext.innerHTML = `
          ${dict.btnNext}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        `;
      }
    }
  }

  function handleOptionSelect(type) {
    state.answers[state.currentQuestionIndex] = type;
    saveStateToLocalStorage();

    // Visual selection feedback toggle
    const buttons = dom.optionsList.querySelectorAll('.option-button');
    buttons.forEach(btn => {
      if (btn.dataset.type === type) {
        btn.classList.add('selected');
      } else {
        btn.classList.remove('selected');
      }
    });

    if (dom.btnNext) dom.btnNext.disabled = false;

    // Auto-advance delay for smooth flow
    setTimeout(() => {
      // Only auto-advance if we didn't click back or change screen during the timeout
      if (state.answers[state.currentQuestionIndex] === type) {
        navigateNext();
      }
    }, 380);
  }

  function navigatePrev() {
    if (state.currentQuestionIndex > 0) {
      state.currentQuestionIndex--;
      saveStateToLocalStorage();
      renderQuestion();
    }
  }

  function navigateNext() {
    if (state.answers[state.currentQuestionIndex] === null) return;

    const questionsList = getActiveQuestions();
    if (state.currentQuestionIndex < questionsList.length - 1) {
      state.currentQuestionIndex++;
      saveStateToLocalStorage();
      renderQuestion();
    } else {
      // Last question submitted
      state.status = 'completed';
      saveStateToLocalStorage();
      calculateAndRenderResults();
      showScreen('results-screen');
    }
  }

  // --- Results Calculator & Dashboard Renderer ---
  function calculateAndRenderResults() {
    const questionsList = getActiveQuestions();
    const totalQuestions = questionsList.length;
    
    // Counts
    const counts = { V: 0, A: 0, K: 0 };
    state.answers.forEach(ans => {
      if (ans && counts[ans] !== undefined) counts[ans]++;
    });

    // Percentages
    let vPct = Math.round((counts.V / totalQuestions) * 100);
    let aPct = Math.round((counts.A / totalQuestions) * 100);
    let kPct = Math.round((counts.K / totalQuestions) * 100);

    // Adjust rounding errors so total is exactly 100%
    const sum = vPct + aPct + kPct;
    if (sum !== 100) {
      const diff = 100 - sum;
      // Adjust the largest one
      if (vPct >= aPct && vPct >= kPct) vPct += diff;
      else if (aPct >= vPct && aPct >= kPct) aPct += diff;
      else kPct += diff;
    }

    // Set numbers in UI
    const dict = window.VAK_TRANSLATIONS[state.lang] || window.VAK_TRANSLATIONS.en;
    const suffixV = counts.V === 1 ? dict.countSuffix : dict.countsSuffix;
    const suffixA = counts.A === 1 ? dict.countSuffix : dict.countsSuffix;
    const suffixK = counts.K === 1 ? dict.countSuffix : dict.countsSuffix;

    if (dom.countVisual) dom.countVisual.textContent = `${counts.V} ${suffixV}`;
    if (dom.countAuditory) dom.countAuditory.textContent = `${counts.A} ${suffixA}`;
    if (dom.countKinaesthetic) dom.countKinaesthetic.textContent = `${counts.K} ${suffixK}`;

    if (dom.percentVisual) dom.percentVisual.textContent = `${vPct}%`;
    if (dom.percentAuditory) dom.percentAuditory.textContent = `${aPct}%`;
    if (dom.percentKinaesthetic) dom.percentKinaesthetic.textContent = `${kPct}%`;

    // SVG radial offsets calculation
    const strokeDasharray = {
      V: 534,
      A: 408,
      K: 282
    };

    // Trigger sweeping animation using a small timeout
    setTimeout(() => {
      if (dom.circleVisual) dom.circleVisual.style.strokeDashoffset = strokeDasharray.V - (vPct / 100) * strokeDasharray.V;
      if (dom.circleAuditory) dom.circleAuditory.style.strokeDashoffset = strokeDasharray.A - (aPct / 100) * strokeDasharray.A;
      if (dom.circleKinaesthetic) dom.circleKinaesthetic.style.strokeDashoffset = strokeDasharray.K - (kPct / 100) * strokeDasharray.K;
    }, 150);

    // Dominant learning style profile evaluation
    let dominantKey = '';
    const maxVal = Math.max(counts.V, counts.A, counts.K);
    const ties = [];
    if (counts.V === maxVal) ties.push('V');
    if (counts.A === maxVal) ties.push('A');
    if (counts.K === maxVal) ties.push('K');

    if (ties.length === 3) {
      dominantKey = 'VAK';
    } else if (ties.length === 2) {
      dominantKey = ties.sort().join(''); // 'VA', 'VK', 'AK'
    } else {
      dominantKey = ties[0]; // 'V', 'A', 'K'
    }

    const baseProfile = PROFILE_DETAILS[dominantKey];
    const profileText = dict.profiles[dominantKey];
    if (profileText && baseProfile) {
      if (dom.dominantStyleTitle) dom.dominantStyleTitle.textContent = profileText.title;
      if (dom.dominantStyleDesc) dom.dominantStyleDesc.textContent = profileText.desc;
      
      // Update badge
      if (dom.dominantStyleBadge) {
        dom.dominantStyleBadge.className = `dominant-badge ${baseProfile.badgeClass}`;
        dom.dominantStyleBadge.textContent = ties.length > 1 ? dict.dominantBadgeCombined : dict.dominantBadgeStyle;
      }

      // Update tips
      if (dom.tipsList) {
        dom.tipsList.innerHTML = '';
        profileText.tips.forEach(tip => {
          const li = document.createElement('li');
          li.textContent = tip;
          dom.tipsList.appendChild(li);
        });
      }

      // Default overlay text to the dominant profile
      const coreWord = profileText.title.split(' ').filter(w => w.toLowerCase() !== 'learner' && w.toLowerCase() !== 'cursant' && w.toLowerCase() !== 'apprenant')[0];
      updateOverlayText(maxVal === counts.V ? vPct : (maxVal === counts.A ? aPct : kPct), coreWord);
    }
  }

  let confirmCallback = null;

  function showConfirmModal(callback) {
    confirmCallback = callback;
    if (dom.confirmModal) {
      dom.confirmModal.classList.add('active');
      dom.confirmModal.setAttribute('aria-hidden', 'false');
    }
  }

  function hideConfirmModal() {
    if (dom.confirmModal) {
      dom.confirmModal.classList.remove('active');
      dom.confirmModal.setAttribute('aria-hidden', 'true');
    }
    confirmCallback = null;
  }

  function restoreOverlayToDominant() {
    const percentVisualEl = dom.percentVisual;
    const percentAuditoryEl = dom.percentAuditory;
    const percentKinaestheticEl = dom.percentKinaesthetic;
    
    if (!percentVisualEl || !percentAuditoryEl || !percentKinaestheticEl) return;
    
    const pcts = {
      V: parseInt(percentVisualEl.textContent, 10) || 0,
      A: parseInt(percentAuditoryEl.textContent, 10) || 0,
      K: parseInt(percentKinaestheticEl.textContent, 10) || 0
    };
    
    const maxVal = Math.max(pcts.V, pcts.A, pcts.K);
    let dominantType = 'V';
    if (pcts.A === maxVal) dominantType = 'A';
    else if (pcts.K === maxVal) dominantType = 'K';

    const dict = window.VAK_TRANSLATIONS[state.lang] || window.VAK_TRANSLATIONS.en;
    const labels = {
      V: dict.profiles.V.title.split(' ').filter(w => w.toLowerCase() !== 'learner' && w.toLowerCase() !== 'cursant' && w.toLowerCase() !== 'apprenant')[0],
      A: dict.profiles.A.title.split(' ').filter(w => w.toLowerCase() !== 'learner' && w.toLowerCase() !== 'cursant' && w.toLowerCase() !== 'apprenant')[0],
      K: dict.profiles.K.title.split(' ').filter(w => w.toLowerCase() !== 'learner' && w.toLowerCase() !== 'cursant' && w.toLowerCase() !== 'apprenant')[0]
    };
    
    const titleEl = dom.dominantStyleTitle;
    const titleText = titleEl ? titleEl.textContent : '';
    let label = labels[dominantType] || titleText.split(' ')[0];

    updateOverlayText(maxVal, label);
  }

  function applyLanguage() {
    const dict = window.VAK_TRANSLATIONS[state.lang];
    if (!dict) return;

    if (dom.langSelect) dom.langSelect.value = state.lang;

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        if (el.tagName === 'OPTION' || el.tagName === 'SPAN' || el.tagName === 'H1' || el.tagName === 'H2' || el.tagName === 'H3' || el.tagName === 'P' || el.tagName === 'DIV') {
          el.innerHTML = dict[key];
        } else {
          el.textContent = dict[key];
        }
      }
    });

    if (state.status === 'in_progress') {
      renderQuestion();
    } else if (state.status === 'completed') {
      calculateAndRenderResults();
    }
    renderSplashButtons();
  }

  function handleLanguageChange(e) {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    state.lang = e.target.value;
    saveStateToLocalStorage();
    applyLanguage();
  }

  function downloadShareCard() {
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 630;
    const ctx = canvas.getContext('2d');

    const htmlStyle = getComputedStyle(document.documentElement);
    const primaryColor = htmlStyle.getPropertyValue('--primary-color').trim() || '#3b82f6';
    const secondaryColor = htmlStyle.getPropertyValue('--secondary-color').trim() || '#10b981';
    const accentColor = htmlStyle.getPropertyValue('--accent-color').trim() || '#f59e0b';
    
    const bgGrad = ctx.createLinearGradient(0, 0, 1200, 630);
    bgGrad.addColorStop(0, '#0f172a');
    bgGrad.addColorStop(1, '#1e293b');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 1200, 630);

    const radialGlow = ctx.createRadialGradient(900, 280, 50, 900, 280, 450);
    radialGlow.addColorStop(0, primaryColor + '20');
    radialGlow.addColorStop(1, 'rgba(15, 23, 42, 0)');
    ctx.fillStyle = radialGlow;
    ctx.fillRect(0, 0, 1200, 630);

    ctx.fillStyle = primaryColor;
    ctx.fillRect(0, 0, 8, 630);

    const dict = window.VAK_TRANSLATIONS[state.lang] || window.VAK_TRANSLATIONS.en;

    ctx.fillStyle = primaryColor;
    ctx.font = '800 24px system-ui, -apple-system, sans-serif';
    ctx.fillText('VAK ASSESSMENT', 60, 75);

    ctx.fillStyle = '#ffffff';
    ctx.font = '800 48px system-ui, -apple-system, sans-serif';
    ctx.fillText(dict.resultsTitle, 60, 150);

    const questionsList = getActiveQuestions();
    const totalQuestions = questionsList.length;
    const counts = { V: 0, A: 0, K: 0 };
    state.answers.forEach(ans => {
      if (ans && counts[ans] !== undefined) counts[ans]++;
    });

    let vPct = Math.round((counts.V / totalQuestions) * 100);
    let aPct = Math.round((counts.A / totalQuestions) * 100);
    let kPct = Math.round((counts.K / totalQuestions) * 100);

    const sum = vPct + aPct + kPct;
    if (sum !== 100) {
      const diff = 100 - sum;
      if (vPct >= aPct && vPct >= kPct) vPct += diff;
      else if (aPct >= vPct && aPct >= kPct) aPct += diff;
      else kPct += diff;
    }

    let dominantKey = '';
    const maxVal = Math.max(counts.V, counts.A, counts.K);
    const ties = [];
    if (counts.V === maxVal) ties.push('V');
    if (counts.A === maxVal) ties.push('A');
    if (counts.K === maxVal) ties.push('K');
    if (ties.length === 3) dominantKey = 'VAK';
    else if (ties.length === 2) dominantKey = ties.sort().join('');
    else dominantKey = ties[0];

    const profileText = dict.profiles[dominantKey];
    const badgeText = ties.length > 1 ? dict.dominantBadgeCombined : dict.dominantBadgeStyle;

    ctx.fillStyle = primaryColor + '25';
    ctx.strokeStyle = primaryColor;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    if (ctx.roundRect) {
      ctx.roundRect(60, 200, ctx.measureText(badgeText.toUpperCase()).width + 30, 36, 18);
    } else {
      ctx.rect(60, 200, ctx.measureText(badgeText.toUpperCase()).width + 30, 36);
    }
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 13px system-ui, -apple-system, sans-serif';
    ctx.letterSpacing = '1.5px';
    ctx.fillText(badgeText.toUpperCase(), 75, 223);
    ctx.letterSpacing = '0px';

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 36px system-ui, -apple-system, sans-serif';
    ctx.fillText(profileText ? profileText.title : '', 60, 285);

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'normal 18px system-ui, -apple-system, sans-serif';
    const descText = profileText ? profileText.desc : '';
    drawTextWordWrap(ctx, descText, 60, 335, 520, 28);

    const centerX = 900;
    const centerY = 250;
    
    ctx.lineWidth = 20;
    ctx.lineCap = 'round';
    
    ctx.strokeStyle = '#334155';
    ctx.beginPath();
    ctx.arc(centerX, centerY, 140, 0, 2 * Math.PI);
    ctx.stroke();
    ctx.strokeStyle = primaryColor;
    ctx.beginPath();
    ctx.arc(centerX, centerY, 140, -Math.PI / 2, -Math.PI / 2 + (vPct / 100) * 2 * Math.PI);
    ctx.stroke();

    ctx.strokeStyle = '#334155';
    ctx.beginPath();
    ctx.arc(centerX, centerY, 105, 0, 2 * Math.PI);
    ctx.stroke();
    ctx.strokeStyle = secondaryColor;
    ctx.beginPath();
    ctx.arc(centerX, centerY, 105, -Math.PI / 2, -Math.PI / 2 + (aPct / 100) * 2 * Math.PI);
    ctx.stroke();

    ctx.strokeStyle = '#334155';
    ctx.beginPath();
    ctx.arc(centerX, centerY, 70, 0, 2 * Math.PI);
    ctx.stroke();
    ctx.strokeStyle = accentColor;
    ctx.beginPath();
    ctx.arc(centerX, centerY, 70, -Math.PI / 2, -Math.PI / 2 + (kPct / 100) * 2 * Math.PI);
    ctx.stroke();

    const maxValPct = maxVal === counts.V ? vPct : (maxVal === counts.A ? aPct : kPct);
    const coreWord = profileText ? profileText.title.split(' ').filter(w => w.toLowerCase() !== 'learner' && w.toLowerCase() !== 'cursant' && w.toLowerCase() !== 'apprenant')[0] : '';
    
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.font = 'bold 36px system-ui, -apple-system, sans-serif';
    ctx.fillText(`${maxValPct}%`, centerX, centerY + 2);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '600 14px system-ui, -apple-system, sans-serif';
    ctx.fillText(coreWord.toUpperCase(), centerX, centerY + 26);
    ctx.textAlign = 'left';

    const legendY = 460;
    const legendSpacing = 200;
    const startLegendX = centerX - 270;

    ctx.fillStyle = primaryColor;
    ctx.beginPath();
    ctx.arc(startLegendX, legendY, 8, 0, 2 * Math.PI);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 16px system-ui, -apple-system, sans-serif';
    ctx.fillText(`${vPct}%`, startLegendX + 20, legendY + 6);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '500 13px system-ui, -apple-system, sans-serif';
    ctx.fillText(dict.legendVisual.split(' ')[0].toUpperCase(), startLegendX + 75, legendY + 5);

    ctx.fillStyle = secondaryColor;
    ctx.beginPath();
    ctx.arc(startLegendX + legendSpacing, legendY, 8, 0, 2 * Math.PI);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 16px system-ui, -apple-system, sans-serif';
    ctx.fillText(`${aPct}%`, startLegendX + legendSpacing + 20, legendY + 6);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '500 13px system-ui, -apple-system, sans-serif';
    ctx.fillText(dict.legendAuditory.split(' ')[0].toUpperCase(), startLegendX + legendSpacing + 75, legendY + 5);

    ctx.fillStyle = accentColor;
    ctx.beginPath();
    ctx.arc(startLegendX + 2 * legendSpacing, legendY, 8, 0, 2 * Math.PI);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 16px system-ui, -apple-system, sans-serif';
    ctx.fillText(`${kPct}%`, startLegendX + 2 * legendSpacing + 20, legendY + 6);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '500 13px system-ui, -apple-system, sans-serif';
    ctx.fillText(dict.legendKinaesthetic.split(' ')[0].toUpperCase(), startLegendX + 2 * legendSpacing + 75, legendY + 5);

    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(60, 560);
    ctx.lineTo(1140, 560);
    ctx.stroke();

    ctx.fillStyle = '#475569';
    ctx.font = '500 13px system-ui, -apple-system, sans-serif';
    ctx.fillText('vak-assessment.github.io', 60, 595);

    ctx.textAlign = 'right';
    ctx.fillText(dict.footerDisclaimer, 1140, 595);
    ctx.textAlign = 'left';

    const dataURL = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = `VAK_Learning_Style_${state.lang}.png`;
    link.href = dataURL;
    link.click();
  }

  function drawTextWordWrap(ctx, text, x, y, maxWidth, lineHeight) {
    const words = text.split(' ');
    let line = '';
    let currentY = y;
    for (let n = 0; n < words.length; n++) {
      const testLine = line + words[n] + ' ';
      const metrics = ctx.measureText(testLine);
      const testWidth = metrics.width;
      if (testWidth > maxWidth && n > 0) {
        ctx.fillText(line, x, currentY);
        line = words[n] + ' ';
        currentY += lineHeight;
      } else {
        line = testLine;
      }
    }
    ctx.fillText(line, x, currentY);
  }

  function updateOverlayText(pct, label) {
    if (dom.overlayPercentage) dom.overlayPercentage.textContent = `${pct}%`;
    if (dom.overlayLabel) dom.overlayLabel.textContent = label;
  }

  function resetSpeakButtonState() {
    if (!dom.btnSpeak) return;
    dom.btnSpeak.classList.remove('playing');
    const playIcon = dom.btnSpeak.querySelector('.play-icon');
    const stopIcon = dom.btnSpeak.querySelector('.stop-icon');
    const speakText = document.getElementById('btn-speak-text');
    const dict = window.VAK_TRANSLATIONS[state.lang] || window.VAK_TRANSLATIONS.en;
    
    if (playIcon) playIcon.style.display = 'block';
    if (stopIcon) stopIcon.style.display = 'none';
    if (speakText) speakText.textContent = dict.btnSpeak;
  }

  function handleSpeakToggle() {
    if (!window.speechSynthesis) {
      alert('Your browser does not support text-to-speech synthesis.');
      return;
    }

    if (window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel();
      resetSpeakButtonState();
      return;
    }

    const dict = window.VAK_TRANSLATIONS[state.lang] || window.VAK_TRANSLATIONS.en;
    const titleText = dom.dominantStyleTitle ? dom.dominantStyleTitle.textContent : '';
    const descText = dom.dominantStyleDesc ? dom.dominantStyleDesc.textContent : '';
    
    let tipsText = '';
    if (dom.tipsList) {
      const tips = Array.from(dom.tipsList.querySelectorAll('li')).map(li => li.textContent);
      tipsText = dict.tipsTitle + ' ' + tips.join('. ');
    }

    const textToSpeak = `${titleText}. ${descText}. ${tipsText}`;

    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    
    const voices = window.speechSynthesis.getVoices();
    let langCode = 'en-US';
    if (state.lang === 'ro') langCode = 'ro-RO';
    else if (state.lang === 'fr') langCode = 'fr-FR';
    
    utterance.lang = langCode;

    const matchedVoice = voices.find(voice => voice.lang.startsWith(langCode.substring(0, 2)));
    if (matchedVoice) {
      utterance.voice = matchedVoice;
    }

    utterance.onstart = () => {
      dom.btnSpeak.classList.add('playing');
      const playIcon = dom.btnSpeak.querySelector('.play-icon');
      const stopIcon = dom.btnSpeak.querySelector('.stop-icon');
      const speakText = document.getElementById('btn-speak-text');
      if (playIcon) playIcon.style.display = 'none';
      if (stopIcon) stopIcon.style.display = 'block';
      if (speakText) speakText.textContent = dict.btnSpeakStop;
    };

    utterance.onend = () => {
      resetSpeakButtonState();
    };

    utterance.onerror = () => {
      resetSpeakButtonState();
    };

    window.speechSynthesis.speak(utterance);
  }

  // --- Initializer Event Attachments ---
  function setupEventListeners() {
    setupInstallPrompt();
    if (dom.themeSelect) dom.themeSelect.addEventListener('change', handleThemeChange);
    if (dom.langSelect) dom.langSelect.addEventListener('change', handleLanguageChange);
    if (dom.modeToggle) dom.modeToggle.addEventListener('click', handleModeToggle);
    if (dom.btnPrev) dom.btnPrev.addEventListener('click', navigatePrev);
    if (dom.btnNext) dom.btnNext.addEventListener('click', navigateNext);
    if (dom.btnPrint) dom.btnPrint.addEventListener('click', () => window.print());
    if (dom.btnShareCard) dom.btnShareCard.addEventListener('click', downloadShareCard);
    if (dom.btnSpeak) dom.btnSpeak.addEventListener('click', handleSpeakToggle);
    
    // Custom Restart Modal event triggers
    if (dom.btnReset) {
      dom.btnReset.addEventListener('click', () => {
        showConfirmModal(() => {
          resetAssessment();
          showScreen('splash-screen');
        });
      });
    }

    if (dom.modalBtnCancel) {
      dom.modalBtnCancel.addEventListener('click', hideConfirmModal);
    }

    if (dom.modalBtnConfirm) {
      dom.modalBtnConfirm.addEventListener('click', () => {
        if (confirmCallback) confirmCallback();
        hideConfirmModal();
      });
    }

    if (dom.confirmModal) {
      dom.confirmModal.addEventListener('click', (e) => {
        if (e.target === dom.confirmModal) {
          hideConfirmModal();
        }
      });
    }

    // Legend Hover Interactions (Persistent Setup)
    const circles = {
      V: dom.circleVisual,
      A: dom.circleAuditory,
      K: dom.circleKinaesthetic
    };

    if (dom.legendItems) {
      dom.legendItems.forEach(item => {
        const type = item.getAttribute('data-type');
        
        item.addEventListener('mouseenter', () => {
          if (state.status !== 'completed') return;

          const percentVisualEl = dom.percentVisual;
          const percentAuditoryEl = dom.percentAuditory;
          const percentKinaestheticEl = dom.percentKinaesthetic;
          
          if (!percentVisualEl || !percentAuditoryEl || !percentKinaestheticEl) return;

          const pcts = {
            V: parseInt(percentVisualEl.textContent, 10) || 0,
            A: parseInt(percentAuditoryEl.textContent, 10) || 0,
            K: parseInt(percentKinaestheticEl.textContent, 10) || 0
          };
          const dict = window.VAK_TRANSLATIONS[state.lang] || window.VAK_TRANSLATIONS.en;
          const labels = {
            V: dict.profiles.V.title.split(' ').filter(w => w.toLowerCase() !== 'learner' && w.toLowerCase() !== 'cursant' && w.toLowerCase() !== 'apprenant')[0],
            A: dict.profiles.A.title.split(' ').filter(w => w.toLowerCase() !== 'learner' && w.toLowerCase() !== 'cursant' && w.toLowerCase() !== 'apprenant')[0],
            K: dict.profiles.K.title.split(' ').filter(w => w.toLowerCase() !== 'learner' && w.toLowerCase() !== 'cursant' && w.toLowerCase() !== 'apprenant')[0]
          };

          updateOverlayText(pcts[type], labels[type]);
          
          // Dim other circles and highlight active one
          Object.keys(circles).forEach(key => {
            if (circles[key]) {
              circles[key].style.opacity = key === type ? '1' : '0.2';
              circles[key].style.strokeWidth = key === type ? '20' : '16';
            }
          });
        });

        item.addEventListener('mouseleave', () => {
          if (state.status !== 'completed') return;

          // Restore overlay text to dominant style
          restoreOverlayToDominant();

          // Restore circles styles
          Object.keys(circles).forEach(key => {
            if (circles[key]) {
              circles[key].style.opacity = '1';
              circles[key].style.strokeWidth = '16';
            }
          });
        });
      });
    }
  }

  // --- Service Worker & PWA Install Prompt ---
  let deferredPrompt = null;

  function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js')
          .then(reg => console.log('[Service Worker] Registered successfully:', reg.scope))
          .catch(err => console.error('[Service Worker] Registration failed:', err));
      });
    }
  }

  function setupInstallPrompt() {
    window.addEventListener('beforeinstallprompt', (e) => {
      // Prevent the mini-infobar from appearing on mobile
      e.preventDefault();
      // Stash the event so it can be triggered later
      deferredPrompt = e;
      // Update UI notify the user they can install the PWA
      if (dom.btnInstall) {
        dom.btnInstall.style.display = 'flex';
      }
    });

    if (dom.btnInstall) {
      dom.btnInstall.addEventListener('click', () => {
        if (!deferredPrompt) return;
        // Show the install prompt
        deferredPrompt.prompt();
        // Wait for the user to respond to the prompt
        deferredPrompt.userChoice.then((choiceResult) => {
          if (choiceResult.outcome === 'accepted') {
            console.log('[PWA] User accepted the install prompt');
          } else {
            console.log('[PWA] User dismissed the install prompt');
          }
          deferredPrompt = null;
          dom.btnInstall.style.display = 'none';
        });
      });
    }

    window.addEventListener('appinstalled', () => {
      console.log('[PWA] VAK Assessment was installed successfully');
      deferredPrompt = null;
      if (dom.btnInstall) {
        dom.btnInstall.style.display = 'none';
      }
    });
  }

  // --- App Entry Point ---
  document.addEventListener('DOMContentLoaded', () => {
    cacheDom();
    loadStateFromLocalStorage();
    applyThemeAndMode();
    applyLanguage();
    setupEventListeners();
    renderSplashButtons();
    registerServiceWorker();
  });
})();
