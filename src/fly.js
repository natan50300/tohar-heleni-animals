// Fly a copy of a picture from where it is to another element (a food to a mouth, a baby to its mother).
export function flyTo(from, to, { scale = 0.6, ms = 650 } = {}) {
  const a = from.getBoundingClientRect();
  const b = to.getBoundingClientRect();
  const c = from.cloneNode();
  c.className = 'flyer';
  Object.assign(c.style, { left: `${a.left}px`, top: `${a.top}px`, width: `${a.width}px`, height: `${a.height}px` });
  document.body.append(c);
  const dx = b.left + b.width / 2 - (a.left + a.width / 2);
  const dy = b.top + b.height / 2 - (a.top + a.height / 2);
  const anim = c.animate(
    [
      { transform: 'translate(0,0) scale(1)' },
      { transform: `translate(${dx * 0.5}px, ${dy * 0.5 - 80}px) scale(1.15)`, offset: 0.5 },
      { transform: `translate(${dx}px, ${dy}px) scale(${scale})` },
    ],
    { duration: ms, easing: 'ease-in-out' },
  );
  return anim.finished.then(() => c.remove()).catch(() => c.remove());
}
