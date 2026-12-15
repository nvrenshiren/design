// Static brand artwork. Paint once at export resolution, independent of the
// viewport and playback state. The transparent left edge leaves room for type.
export function drawBrandWave(canvas) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = 800, h = 420;
  ctx.save();
  ctx.scale(canvas.width / w, canvas.height / h);
  ctx.clearRect(0, 0, w, h);
  let seed = 83;
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  function bloom(x, y, radius, color) {
    const light = ctx.createRadialGradient(x, y, 0, x, y, radius);
    light.addColorStop(0, color);
    light.addColorStop(1, 'transparent');
    ctx.fillStyle = light;
    ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
  }
  ctx.globalCompositeOperation = 'lighter';
  bloom(430, 190, 265, '#007a493d');
  bloom(716, 245, 265, '#007fa347');
  bloom(562, 82, 190, '#61a91723');

  // Offset the crests across the depth of a folded sheet. The bright edge
  // and the trailing dotted strands share the same continuous cubic paths.
  function strand(t, offset) {
    const arc = Math.sin(t * Math.PI);
    ctx.beginPath();
    ctx.moveTo(0, 238 + 38*t + offset);
    ctx.bezierCurveTo(145, 102 + t*272, 172 + 65*t, 345 - 146*t, 281 + 35*t, 269 - 143*t + 33*arc);
    ctx.bezierCurveTo(380 + 72*t, 198 - 132*t, 403 + 47*t, 39 + 274*t, 502 + 76*t, 66 + 273*t - 28*arc);
    ctx.bezierCurveTo(600 + 40*t, 93 + 267*t, 600 + 82*t, 315 - 214*t, 712 + 70*t, 268 - 143*t);
    ctx.bezierCurveTo(792 + 65*t, 235 - 88*t, 817, 75 + 43*t, 893, 65 + 70*t);
    ctx.stroke();
  }
  const spectrum = ctx.createLinearGradient(0, 0, w, 0);
  for (const [point, color] of [[0,'#00656e'],[.19,'#00bdd0'],[.39,'#08ffab'],[.54,'#71fa79'],[.66,'#d6ff62'],[.79,'#1effb2'],[.97,'#10c5ff']]) {
    spectrum.addColorStop(point, color);
  }
  ctx.strokeStyle = spectrum;
  for (let i = 0; i < 135; i++) {
    const t = i / 134;
    ctx.globalAlpha = .012 + .025*Math.cos(7*t)**2;
    ctx.lineWidth = 6;
    strand(t, 0);
  }
  for (let i = -38; i <= 184; i++) {
    const t = i / 164;
    const edge = i < 0 || i > 164;
    ctx.globalAlpha = edge ? .11*random() : .11 + .41*Math.pow(Math.cos(t*3.2), 6) + .09*random();
    ctx.lineWidth = edge ? .52 : .57 + .28*random();
    ctx.setLineDash(i % 3 === 0 ? [] : [.55 + random()*.7, 1.3 + random()*2]);
    ctx.lineDashOffset = random()*5;
    strand(t, 0);
  }
  ctx.setLineDash([]);
  for (let i = 0; i < 2700; i++) {
    const x = 800*random(), y = 420*random();
    const r = .15 + random()**6 * 1.1;
    ctx.fillStyle = spectrum;
    ctx.globalAlpha = .08 + .72*random()**3;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI*2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = 'destination-in';
  const fade = ctx.createLinearGradient(0,0,335,0);
  fade.addColorStop(0,'transparent');
  fade.addColorStop(1,'black');
  ctx.fillStyle = fade;
  ctx.fillRect(0,0,w,h);
  ctx.restore();
}
