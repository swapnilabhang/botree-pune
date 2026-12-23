export default function init() {

  // Advertising card var slogans badaltat
  const ad = document.querySelector('.ad');
  const lines = ['Your brand here', 'Big sale this weekend', 'Now open near you'];
  let n = 0;
  if (ad && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    setInterval(() => { ad.textContent = lines[++n % lines.length]; }, 2000);
  }
}
