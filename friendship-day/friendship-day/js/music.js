/* ==========================================================================
   music.js — floating music player (Nambiye)
   Note: the audio file itself is NOT bundled (copyright). Add your own file
   at assets/music/nambiye.mp3 — see README for details.
   ========================================================================== */

(function () {
  function initMusicPlayer() {
    const audio = document.getElementById('bg-audio');
    const playBtn = document.getElementById('music-play-btn');
    const muteBtn = document.getElementById('music-mute-btn');
    const progressBar = document.getElementById('music-progress');
    const progressFill = document.getElementById('music-progress-fill');
    const art = document.getElementById('music-art');
    const player = document.getElementById('music-player');
    const tuckBtn = document.getElementById('music-tuck-btn');

    if (!audio || !playBtn) return;

    let userPaused = false;

    function setPlayingUI(isPlaying) {
      playBtn.innerHTML = isPlaying
        ? '<i class="fa-solid fa-pause" aria-hidden="true"></i>'
        : '<i class="fa-solid fa-play" aria-hidden="true"></i>';
      art.classList.toggle('playing', isPlaying);
      playBtn.setAttribute('aria-label', isPlaying ? 'Pause music' : 'Play music');
    }

    function tryPlay() {
      const p = audio.play();
      if (p && p.catch) {
        p.then(() => setPlayingUI(true)).catch(() => setPlayingUI(false));
      }
    }

    playBtn.addEventListener('click', () => {
      if (audio.paused) {
        userPaused = false;
        tryPlay();
      } else {
        userPaused = true;
        audio.pause();
        setPlayingUI(false);
      }
    });

    if (muteBtn) {
      muteBtn.addEventListener('click', () => {
        audio.muted = !audio.muted;
        muteBtn.innerHTML = audio.muted
          ? '<i class="fa-solid fa-volume-xmark" aria-hidden="true"></i>'
          : '<i class="fa-solid fa-volume-high" aria-hidden="true"></i>';
      });
    }

    audio.addEventListener('timeupdate', () => {
      if (!audio.duration) return;
      const pct = (audio.currentTime / audio.duration) * 100;
      if (progressFill) progressFill.style.width = pct + '%';
    });

    if (progressBar) {
      progressBar.addEventListener('click', (e) => {
        const rect = progressBar.getBoundingClientRect();
        const ratio = (e.clientX - rect.left) / rect.width;
        if (audio.duration) audio.currentTime = ratio * audio.duration;
      });
    }

    if (tuckBtn && player) {
      tuckBtn.addEventListener('click', () => player.classList.toggle('tucked'));
    }

    audio.addEventListener('play', () => setPlayingUI(true));
    audio.addEventListener('pause', () => setPlayingUI(false));

    // Attempt autoplay once the site is unlocked; browsers may still block it,
    // in which case the play button lets Pinky start it with one tap.
    window.addEventListener('fsd:unlocked', () => {
      if (!userPaused) tryPlay();
    });
  }

  window.FSD = window.FSD || {};
  window.FSD.initMusicPlayer = initMusicPlayer;
})();
