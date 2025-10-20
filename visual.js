const { sculptToHydraRenderer } = await import(
  "https://unpkg.com/shader-park-core/dist/shader-park-core.esm.js"
);

sculptToHydraRenderer(() => {
  let scale = 2.0;
  let s = getSpace();
  let n = 0.3 * noise(scale * s + time / 6);
  color(normal.x * 0.6 + 0.4, normal.y * 0.5 + 0.5, normal.z * 0.8 + 0.2);
  shine(0.9);
  metal(0.9);
  rotateY(time / 2);
  rotateX(time);
  union();
  rotateY(-time);
  sphere(0.4 + n);
}).out(o0);

osc(10, 0.05, 1.2)
  .rotate(0.2, 0.1)
  .color(0.8, 0.3, 1)
  .modulate(noise(3, 0.4))
  .blend(o0, 0.6)
  .modulate(noise(2, 0.3))
  .contrast(1.3)
  .saturate(1.6)
  .brightness(-0.1)
  .out(o1);

src(o1)
  .modulate(osc(4, 0.1, 0.8))
  .diff(o0)
  .blend(o1, 0.8)
  .posterize(30)
  .modulate(noise(1, 0.3))
  .out(o2);

render(o2);

// --- CAPA DE SOMBRA SUAVE DETRÁS DEL TEXTO ---
const backdrop = document.createElement("div");
Object.assign(backdrop.style, {
  position: "fixed",
  top: "50%",
  left: "50%",
  width: "60vw",
  height: "auto",
  transform: "translate(-50%, -50%)",
  background: "rgba(0, 0, 0, 0.35)",
  filter: "blur(12px)",
  borderRadius: "40px",
  zIndex: "999",
});
document.body.appendChild(backdrop);

// --- TEXTO ---
const textDiv = document.createElement("div");
textDiv.innerText = "«Lo divino no es menos paradógico que el vicio»";
Object.assign(textDiv.style, {
  position: "fixed",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  fontFamily: "'Times New Roman', serif",
  fontSize: "3vh",
  color: "hsl(280, 100%, 90%)",
  fontWeight: "600",
  letterSpacing: "1px",
  textAlign: "center",
  textShadow: `
    0 0 30px rgba(255, 200, 255, 0.9),
    0 0 60px rgba(180, 100, 255, 0.8),
    0 0 120px rgba(150, 80, 255, 0.6)
  `,
  pointerEvents: "none",
  whiteSpace: "pre-line",
  zIndex: "1000",
});
document.body.appendChild(textDiv);

function floatText() {
  const t = performance.now() * 0.001;
  const x = Math.sin(t * 0.4) * 10;
  const y = Math.cos(t * 0.6) * 6;
  const hue = (Math.sin(t * 0.15) * 120 + 280) % 360;
  textDiv.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`;
  textDiv.style.color = `hsl(${hue}, 100%, 90%)`;
  textDiv.style.textShadow = `
    0 0 30px hsla(${hue}, 100%, 85%, 0.9),
    0 0 80px hsla(${(hue + 60) % 360}, 90%, 75%, 0.7),
    0 0 160px hsla(${(hue + 120) % 360}, 90%, 70%, 0.5)
  `;
  textDiv.style.opacity = 0.9 + 0.1 * Math.sin(t * 0.5);
  requestAnimationFrame(floatText);
}
floatText();
