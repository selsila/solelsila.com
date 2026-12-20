const video = document.getElementById('reel');

video.addEventListener('click', () => {
  video.muted = !video.muted;
  if (video.paused) {
    video.play();
  }
});
