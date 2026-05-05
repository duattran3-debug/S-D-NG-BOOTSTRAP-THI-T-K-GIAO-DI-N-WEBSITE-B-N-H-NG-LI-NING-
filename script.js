const track = document.getElementById('carouselTrack');
const arrowLeft = document.getElementById('arrowLeft');
const arrowRight = document.getElementById('arrowRight');

if (track && arrowLeft && arrowRight) {

  function getScrollAmount() {
    const card = track.querySelector('.sport-card');
    return card ? card.offsetWidth + 6 : 220;
  }

  function updateArrows() {
    arrowLeft.disabled = track.scrollLeft <= 2;
    arrowRight.disabled = track.scrollLeft + track.offsetWidth >= track.scrollWidth - 2;
  }

  arrowLeft.addEventListener('click', () => {
    track.scrollBy({ left: -getScrollAmount() * 2, behavior: 'smooth' });
  });

  arrowRight.addEventListener('click', () => {
    track.scrollBy({ left: getScrollAmount() * 2, behavior: 'smooth' });
  });

  track.addEventListener('scroll', updateArrows);
  window.addEventListener('resize', updateArrows);
  updateArrows();

  let isDown = false;
  let startX = 0;
  let scrollStart = 0;

  track.addEventListener('mousedown', (e) => {
    isDown = true;
    track.classList.add('dragging');
    startX = e.pageX - track.offsetLeft;
    scrollStart = track.scrollLeft;
  });

  document.addEventListener('mouseup', () => {
    isDown = false;
    track.classList.remove('dragging');
  });

  document.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - track.offsetLeft;
    const dist = (x - startX) * 1.2;
    track.scrollLeft = scrollStart - dist;
  });

  let touchStartX = 0;
  let touchScrollStart = 0;

  track.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].pageX;
    touchScrollStart = track.scrollLeft;
  }, { passive: true });

  track.addEventListener('touchmove', (e) => {
    const dist = touchStartX - e.touches[0].pageX;
    track.scrollLeft = touchScrollStart + dist;
  }, { passive: true });

}