// Improved autoplay behavior with fallback and an unobtrusive Unmute button
const video = document.getElementById('greetingVideo');

function createUnmuteButton() {
  if (document.getElementById('unmuteBtn')) return document.getElementById('unmuteBtn');
  const btn = document.createElement('button');
  btn.id = 'unmuteBtn';
  btn.className = 'unmute-btn';
  btn.textContent = 'Unmute';
  btn.title = 'Unmute and play';
  btn.addEventListener('click', async () => {
    try {
      video.muted = false;
      await video.play();
      btn.remove();
    } catch (err) {
      // still blocked
      console.warn('Unable to play with sound:', err);
    }
  });
  return btn;
}

async function tryAutoplayWithSound() {
  try {
    // try to play with sound
    video.muted = false;
    await video.play();
    return true;
  } catch (err) {
    // blocked — start muted and show unmute button
    try {
      video.muted = true;
      await video.play();
    } catch (e) {
      console.warn('Muted autoplay failed:', e);
    }
    const btn = createUnmuteButton();
    document.querySelector('.video-wrap')?.appendChild(btn);
    return false;
  }
}

if (video) {
  tryAutoplayWithSound();

  // click toggles play/pause
  video.addEventListener('click', () => {
    if (video.paused) video.play(); else video.pause();
  });
}

// Keyboard: Space toggles play/pause; 'M' toggles mute
document.addEventListener('keydown', (e) => {
  if (!video) return;
  if (e.code === 'Space') {
    if (video.paused) video.play(); else video.pause();
    e.preventDefault();
  } else if (e.key.toLowerCase() === 'm') {
    video.muted = !video.muted;
    // remove unmute button when user unmutes via keyboard
    if (!video.muted) {
      document.getElementById('unmuteBtn')?.remove();
    }
  }
});