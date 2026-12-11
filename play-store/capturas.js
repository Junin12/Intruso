// Capturas da loja (390x844 @2x, em português): node play-store/capturas.js ../vila-sossego play-store/capturas
const { chromium } = require('playwright'); const { spawn } = require('child_process'); const fs = require('fs');
const [VILA, OUT] = process.argv.slice(2); fs.mkdirSync(OUT, { recursive: true });
const PORT = 3311, URL = `http://localhost:${PORT}/intruso/`;
const srv = spawn('node', ['server.js', String(PORT)], { cwd: VILA, env: { ...process.env, INTRO_MS: '1500' }, stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const st = (p) => p.evaluate('state'), ses = (p) => p.evaluate('session');
const waitPhase = (p, ph) => p.waitForFunction(`state && state.phase === '${ph}'`, null, { timeout: 90000 });
const shot = (p, n) => p.screenshot({ path: `${OUT}/${n}.png` });
let CODE;
const api = (pid, kw) => fetch(URL + 'api/act', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ code: CODE, pid, ...kw }) }).then((r) => r.text());
(async () => {
  try {
    await sleep(1500);
    const b = await chromium.launch();
    const newpage = async () => (await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, locale: 'pt-BR' })).newPage();
    const host = await newpage(); const pages = [host];
    await host.goto(URL); await host.fill('#nome', 'Ana'); await host.click('.avbtn[data-i="6"]'); await sleep(400); await shot(host, '1-inicio');
    await host.click('[data-act=create]'); await waitPhase(host, 'lobby');
    CODE = (await st(host)).code;
    for (const [n, i] of [['Bruno', 0], ['Carla', 2], ['Davi', 1], ['Eva', 11], ['Fabio', 3], ['Gil', 4]]) {
      const p = await newpage(); pages.push(p); await p.goto(`${URL}?sala=${CODE}`); await p.fill('#nome', n);
      await p.click(`.avbtn[data-i="${i}"]`); await p.click('form[data-form=join] button'); await waitPhase(p, 'lobby');
    }
    await host.waitForFunction('state.players.length === 7');
    const cat = await host.$('.chip[data-act=category][data-v="Comidas"]'); if (cat) await cat.click(); else console.log('sem chip Comidas');
    await host.evaluate(() => window.scrollTo(0, 0)); await sleep(600); await shot(host, '2-sala');
    await host.click('[data-act=start]'); await waitPhase(host, 'clues');
    const pid = []; for (const p of pages) pid.push((await ses(p)).pid);
    const dicas = ['crocante', 'forno', 'sábado', 'massa', 'queijo', 'fatia', 'borda', 'delivery'];
    let did = false;
    for (let t = 0; t < 40; t++) {
      const s = await st(host); if (s.phase !== 'clues') break;
      const cur = s.order[s.turn % s.order.length];
      if (cur === pid[0]) {
        await host.waitForSelector('#dica'); await sleep(600);
        if (!did) { await shot(host, '3-dicas'); did = true; }
        await host.fill('#dica', 'molho'); await host.click('form[data-form=clue] button');
      } else await api(cur, { type: 'clue', text: dicas[t % 8] });
      await host.waitForFunction(`state.turn !== ${s.turn} || state.phase !== 'clues'`); await sleep(200);
    }
    await waitPhase(host, 'vote');
    await api(pid[2], { type: 'chat', text: 'Fabio tá muito suspeito 👀' });
    await api(pid[5], { type: 'chat', text: 'eu?? dei a dica certinha' });
    await sleep(800);
    const roles = []; for (const p of pages) roles.push((await st(p)).role);
    const imps = pid.filter((_, i) => roles[i] === 'impostor'), crew = pid.filter((_, i) => roles[i] === 'crew');
    console.log('papéis', roles.join(','));
    for (const c of crew.slice(0, 3)) if (c !== pid[0]) await api(c, { type: 'vote', target: imps[0] });
    await sleep(700); await shot(host, '4-votacao');
    for (const c of crew) if (c !== pid[0]) await api(c, { type: 'vote', target: imps[0] });
    for (const i of imps) await api(i, { type: 'vote', target: crew.find((c) => c !== pid[0]) });
    if (roles[0] === 'crew') await host.click(`.vcard[data-id="${imps[0]}"]`);
    await sleep(1200);
    if ((await st(host)).phase === 'guess') for (const i of imps) await api(i, { type: 'guess', text: 'lasanha' });
    await waitPhase(host, 'result'); await host.waitForSelector('.banner', { timeout: 40000 }); await sleep(1500);
    await shot(host, '5-resultado');
    for (let k = 0; k < 2000; k++) {
      const s = await st(host);
      if (s.phase === 'final') break;
      if (s.phase === 'result') { const nx = await host.$('[data-act=next]'); if (nx) await nx.click().catch(() => {}); await sleep(800); continue; }
      if (s.phase === 'clues') { await api(s.order[s.turn % s.order.length], { type: 'clue', text: 'dica' + s.turn }); await sleep(150); continue; }
      if (s.phase === 'vote') { for (let i = 0; i < pages.length; i++) { const ps = (await st(pages[i])).players; await api(pid[i], { type: 'vote', target: ps.find((x) => x.id !== pid[i]).id }); } await sleep(600); continue; }
      if (s.phase === 'guess') { for (let i = 0; i < pages.length; i++) if ((await st(pages[i])).role === 'impostor') await api(pid[i], { type: 'guess', text: 'zzz' }); await sleep(600); continue; }
      await sleep(400);
    }
    await sleep(2000); await shot(host, '6-final');
    await b.close();
  } catch (e) { console.error(e); process.exitCode = 1; } finally { srv.kill(); }
})();
