import { spawn } from 'node:child_process';
import { writeFileSync } from 'node:fs';
const chrome = spawn('google-chrome-stable', ['--headless=new','--disable-gpu','--remote-debugging-port=9336','--user-data-dir=/tmp/cdp-perfil4','about:blank'], { stdio: 'ignore' });
const z = ms => new Promise(r => setTimeout(r, ms)); await z(1500);
const t = (await (await fetch('http://127.0.0.1:9336/json')).json()).find(x => x.type === 'page');
const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
let id = 0; const p = {}; ws.onmessage = m => { const d = JSON.parse(m.data); if (p[d.id]) { p[d.id](d.result); delete p[d.id]; } };
const c = (method, params = {}) => new Promise(r => { p[++id] = r; ws.send(JSON.stringify({ id, method, params })); });
const paginas = { portada: '/', post: '/posts/creia-que-lo-tenia-blindado/', lista: '/posts/', sobre: '/sobre-mi/', cv: '/cv/' };
for (const [nombre, ruta] of Object.entries(paginas)) for (const [disp, w, h, mob] of [['movil', 390, 844, true], ['pc', 1366, 900, false]]) {
  await c('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: mob });
  await c('Page.navigate', { url: 'https://ralcaniz.dev' + ruta }); await z(3000);
  const { data } = await c('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width: w, height: mob ? 2400 : 1800, scale: 1 }, captureBeyondViewport: true });
  writeFileSync(`/tmp/cap/web-${nombre}-${disp}.png`, Buffer.from(data, 'base64'));
}
ws.close(); chrome.kill();
