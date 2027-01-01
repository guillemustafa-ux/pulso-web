// The dark background gets lighter around the pointer. It sits behind everything and only moves a fixed layer,
// so it never blocks a click or a scroll. On a touch screen it follows the finger and fades when it lifts.
const light = document.querySelector<HTMLElement>('.fondo-luz');
if (light && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  let x = 0;
  let y = 0;
  let waiting = false;
  const move = (toX: number, toY: number) => {
    x = toX;
    y = toY;
    if (waiting) return;
    waiting = true;
    requestAnimationFrame(() => {
      waiting = false;
      light.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      light.classList.add('prendida');
    });
  };
  const off = () => light.classList.remove('prendida');
  addEventListener('pointermove', (event) => {
    if (event.pointerType === 'mouse') move(event.clientX, event.clientY);
  });
  const touch = (event: TouchEvent) => move(event.touches[0].clientX, event.touches[0].clientY);
  addEventListener('touchstart', touch, { passive: true });
  addEventListener('touchmove', touch, { passive: true });
  addEventListener('touchend', off);
  addEventListener('touchcancel', off);
  document.documentElement.addEventListener('mouseleave', off);
}
