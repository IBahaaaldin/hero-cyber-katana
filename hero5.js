/**
 * Hero 5: The Equalizer (Neon Cyber-Samurai Edition)
 * Interactive Engine: Ambient Audio Synthesis, 3D Parallax Tilt, Modals & Language Switcher
 */

(function () {
  'use strict';

  // DOM Elements
  const btnLangToggle = document.getElementById('btnLangToggle');
  const langTag = document.getElementById('langTag');
  const langName = document.getElementById('langName');
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const menuDrawer = document.getElementById('menuDrawer');
  const drawerCloseBtn = document.getElementById('drawerCloseBtn');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const btnAudioToggle = document.getElementById('btnAudioToggle');
  const playIconSvg = document.getElementById('playIconSvg');
  const katanaCharVideo = document.getElementById('katanaCharVideo');
  if (katanaCharVideo) {
    katanaCharVideo.muted = true;
    const playPromise = katanaCharVideo.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Autoplay policy fallback: ensure muted and retry on first user gesture
        katanaCharVideo.muted = true;
        document.addEventListener('click', () => katanaCharVideo.play(), { once: true });
        document.addEventListener('touchstart', () => katanaCharVideo.play(), { once: true });
      });
    }
  }
  const katanaCharImg = document.getElementById('katanaCharImg');
  const titleWrap = document.getElementById('titleWrap');
  const equalizerCard = document.getElementById('equalizerCard');

  let isArabic = false;

  // --- Modal Management ---
  function openModal(modalId) {
    const dialog = document.getElementById(`modal-${modalId}`);
    if (dialog && typeof dialog.showModal === 'function') {
      dialog.showModal();
    }
  }

  function closeModal(dialog) {
    if (dialog && typeof dialog.close === 'function') {
      dialog.close();
    }
  }

  document.querySelectorAll('[data-modal]').forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const modalId = trigger.getAttribute('data-modal');
      openModal(modalId);
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const dialog = btn.closest('dialog');
      closeModal(dialog);
    });
  });

  document.querySelectorAll('dialog.equalizer-modal').forEach((dialog) => {
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) {
        closeModal(dialog);
      }
    });
  });

  // --- Drawer Navigation ---
  function openDrawer() {
    if (menuDrawer) menuDrawer.classList.add('open');
  }

  function closeDrawer() {
    if (menuDrawer) menuDrawer.classList.remove('open');
  }

  if (hamburgerBtn) hamburgerBtn.addEventListener('click', openDrawer);
  if (drawerCloseBtn) drawerCloseBtn.addEventListener('click', closeDrawer);
  if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeDrawer);

  // --- Language Toggle (EN / AR) ---
  function toggleLanguage() {
    isArabic = !isArabic;
    document.body.classList.toggle('lang-ar', isArabic);
    document.body.classList.toggle('lang-en', !isArabic);
    document.documentElement.setAttribute('dir', isArabic ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', isArabic ? 'ar' : 'en');

    if (langTag) langTag.textContent = isArabic ? 'EN' : 'AR';
    if (langName) langName.textContent = isArabic ? 'English' : 'العربية';

    document.querySelectorAll('[data-en][data-ar]').forEach((el) => {
      el.textContent = isArabic ? el.getAttribute('data-ar') : el.getAttribute('data-en');
    });
  }

  if (btnLangToggle) {
    btnLangToggle.addEventListener('click', toggleLanguage);
  }

  // --- Right-Edge Pagination Dot Interaction ---
  const pageDots = document.querySelectorAll('.page-dot');
  pageDots.forEach((dot, idx) => {
    dot.addEventListener('click', () => {
      pageDots.forEach(d => d.classList.remove('active'));
      dot.classList.add('active');
    });
  });

  // --- Interactive Web Audio Synth (Cinematic Cyberpunk Ambient Pad) ---
  let audioCtx = null;
  let isPlayingAudio = false;
  let osc1 = null;
  let osc2 = null;
  let masterGain = null;

  function initAmbientAudio() {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioContext();

    // Create dual oscillators with detuning for lush cinematic synth drone
    osc1 = audioCtx.createOscillator();
    osc2 = audioCtx.createOscillator();
    const filter = audioCtx.createBiquadFilter();
    masterGain = audioCtx.createGain();

    osc1.type = 'sawtooth';
    osc1.frequency.setValueAtTime(55, audioCtx.currentTime); // Low A1

    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(110.5, audioCtx.currentTime); // A2 slight detune

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(380, audioCtx.currentTime);

    masterGain.gain.setValueAtTime(0.001, audioCtx.currentTime);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(masterGain);
    masterGain.connect(audioCtx.destination);

    osc1.start();
    osc2.start();
  }

  if (btnAudioToggle) {
    btnAudioToggle.addEventListener('click', () => {
      if (!audioCtx) {
        initAmbientAudio();
      }

      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }

      if (!isPlayingAudio) {
        // Fade in
        masterGain.gain.cancelScheduledValues(audioCtx.currentTime);
        masterGain.gain.linearRampToValueAtTime(0.12, audioCtx.currentTime + 1.2);
        isPlayingAudio = true;
        playIconSvg.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>';
      } else {
        // Fade out
        masterGain.gain.cancelScheduledValues(audioCtx.currentTime);
        masterGain.gain.linearRampToValueAtTime(0.0001, audioCtx.currentTime + 0.8);
        isPlayingAudio = false;
        playIconSvg.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><polygon points="7 4 19 12 7 20 7 4"/></svg>';
      }
    });
  }

  // --- 3D Parallax Mouse Tracking on Card ---
  if (equalizerCard) {
    equalizerCard.addEventListener('mousemove', (e) => {
      const rect = equalizerCard.getBoundingClientRect();
      const xNorm = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 to +0.5
      const yNorm = (e.clientY - rect.top) / rect.height - 0.5;

      const mediaEl = katanaCharVideo || katanaCharImg;
      if (mediaEl) {
        mediaEl.style.transform = `translate(${xNorm * 18}px, ${yNorm * 12}px) scale(1.02)`;
      }

      if (titleWrap) {
        titleWrap.style.transform = `translate(calc(-50% + ${xNorm * -14}px), calc(-50% + ${yNorm * -8}px))`;
      }
    });

    equalizerCard.addEventListener('mouseleave', () => {
      const mediaEl = katanaCharVideo || katanaCharImg;
      if (mediaEl) {
        mediaEl.style.transform = 'translate(0, 0) scale(1)';
      }
      if (titleWrap) {
        titleWrap.style.transform = 'translate(-50%, -50%)';
      }
    });
  }

})();
