(() => {
  'use strict';

  const openButton = document.getElementById('open-invite');
  const stage = document.getElementById('envelope-stage');
  const invitation = document.getElementById('invitation');
  const music = document.getElementById('background-music');
  const musicToggle = document.getElementById('music-toggle');
  const musicLabel = musicToggle.querySelector('.music-label');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const eventTime = new Date('2027-01-06T16:00:00+05:30').getTime();
  let opened = false;

  function updateMusicControl() {
    const playing = !music.paused;
    musicToggle.setAttribute('aria-pressed', String(playing));
    musicToggle.setAttribute('aria-label', playing ? 'Pause background music' : 'Play background music');
    musicLabel.textContent = playing ? 'Music on' : 'Music off';
  }

  function playMusic() {
    const attempt = music.play();
    if (attempt && typeof attempt.catch === 'function') {
      attempt.catch(updateMusicControl);
    }
  }

  openButton.addEventListener('click', () => {
    if (opened) return;
    opened = true;
    openButton.disabled = true;
    stage.classList.add('is-opening');
    musicToggle.hidden = false;
    music.volume = 0.5;
    playMusic();

    window.setTimeout(() => {
      stage.hidden = true;
      invitation.hidden = false;
      invitation.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }, reducedMotion.matches ? 0 : 650);
  });

  musicToggle.addEventListener('click', () => {
    if (music.paused) playMusic();
    else music.pause();
  });
  music.addEventListener('play', updateMusicControl);
  music.addEventListener('pause', updateMusicControl);
  music.addEventListener('error', updateMusicControl);
  updateMusicControl();

  const revealTargets = invitation.querySelectorAll('.video-family, .video-event, .video-venue, .video-footer');
  if ('IntersectionObserver' in window && !reducedMotion.matches) {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.08 });
    revealTargets.forEach((target) => {
      target.classList.add('reveal-on-scroll');
      observer.observe(target);
    });
  }

  const status = document.getElementById('countdown-status');
  const calendarDates = document.getElementById('calendar-dates');
  // 1 January 2027 is a Friday; the grid starts on Monday.
  for (let blank = 0; blank < 4; blank++) {
    calendarDates.appendChild(document.createElement('span'));
  }
  for (let day = 1; day <= 31; day++) {
    const date = document.createElement('span');
    date.textContent = String(day);
    if (day === 6) {
      date.className = 'event-mark';
      date.setAttribute('aria-label', '6 January, engagement day');
    }
    calendarDates.appendChild(date);
  }
  function updateCountdown() {
    const remaining = Math.max(0, eventTime - Date.now());
    const units = {
      days: Math.floor(remaining / 86400000),
      hours: Math.floor((remaining % 86400000) / 3600000),
      minutes: Math.floor((remaining % 3600000) / 60000),
      seconds: Math.floor((remaining % 60000) / 1000)
    };
    for (const [name, value] of Object.entries(units)) {
      document.getElementById(name).textContent = String(value).padStart(2, '0');
    }
    if (remaining === 0) {
      status.textContent = 'The celebration day has arrived!';
      window.clearInterval(timer);
    }
  }
  const timer = window.setInterval(updateCountdown, 1000);
  updateCountdown();
})();
