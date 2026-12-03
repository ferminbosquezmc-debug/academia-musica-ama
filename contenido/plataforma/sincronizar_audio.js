/* SMI-12 · Fase 2 (2026-12-03, autorizado por el director). Copia fiel de Audio Técnica en el repositorio.
   Uso:  node sincronizar_audio.js <plataforma.html>              → solo VERIFICA (no escribe nada)
         node sincronizar_audio.js <plataforma.html> --escribir   → actualiza contenido/audio-tecnica/
   Dirección única: plataforma → copia. Nunca abre la plataforma para escribir ni toca otro archivo fuera de
   contenido/audio-tecnica/. Si una copia ya existente cambia, la anterior se mueve a contenido/respaldo/.
   - fuente/AT.js y fuente/ATC.js: los fragmentos exactos de la plataforma (byte a byte).
   - nivel-N/semana-WW.md: el texto que ve el estudiante (después de la renumeración de semanas), por secciones.
   - MAPA.md: inventario (36 módulos, 207 temas, 211 lecciones) y qué recursos visuales y sonoros tiene cada semana.
   Requiere Playwright (ya instalado en el entorno) para leer el texto tal como lo arma la plataforma. */
const fs = require('fs'), path = require('path');
const IN = process.argv[2], ESCRIBIR = process.argv.includes('--escribir');
if (!IN) { console.error('Uso: node sincronizar_audio.js <plataforma.html> [--escribir]'); process.exit(1); }
const REPO = path.resolve(__dirname, '..', '..'), DEST = path.join(REPO, 'contenido', 'audio-tecnica');
const html = fs.readFileSync(IN, 'utf8');
const corte = (a, b) => { const i = html.indexOf(a); if (i < 0) throw new Error('No encuentro ' + a); const j = html.indexOf(b, i); if (j < 0) throw new Error('No encuentro ' + b); return html.slice(i, j); };
const fuente = { 'fuente/AT.js': corte('const AT=[', '\nconst atSi=') + '\n', 'fuente/ATC.js': corte('const ATC={};', 'const atKeys=') };

(async () => {
  const { chromium } = require('playwright');
  const b = await chromium.launch(), p = await b.newPage();
  await p.goto('file://' + path.resolve(IN)); await p.waitForFunction(() => typeof ATC === 'object' && typeof LD === 'object', null, { timeout: 15000 });
  const D = await p.evaluate(() => {
    const dec = s => { const t = document.createElement('textarea'); t.innerHTML = s; return t.value; };
    const md = h => dec(String(h || '')
      .replace(/<(script|style)[\s\S]*?<\/\1>/gi, '')
      .replace(/<svg[^>]*aria-label="([^"]*)"[\s\S]*?<\/svg>/gi, '\n> 🖼️ Esquema: $1\n')
      .replace(/<svg[\s\S]*?<\/svg>/gi, '')
      .replace(/<h[34][^>]*>/gi, '\n#### ').replace(/<\/h[34]>/gi, '\n')
      .replace(/<li[^>]*>/gi, '\n- ').replace(/<br\s*\/?>/gi, '\n')
      .replace(/<\/(p|div|ul|ol|details|summary|table|tr)>/gi, '\n')
      .replace(/<(div|p|tr)(\s[^>]*)?>/gi, '\n').replace(/<\/?(span|td|th|small|label)(\s[^>]*)?>/gi, ' ')
      .replace(/<(b|strong)>/gi, '**').replace(/<\/(b|strong)>/gi, '**')
      .replace(/<button[\s\S]*?<\/button>/gi, '').replace(/<[^>]+>/g, ''))
      .split('\n').map(x => x.replace(/[ \t]+/g, ' ').trim()).join('\n').replace(/\*\*\s*\*\*/g, '').replace(/\n{3,}/g, '\n\n').trim();
    const f = v => { try { return typeof v === 'function' ? v() : v; } catch (e) { return ''; } };
    const out = [];
    AT.forEach((L, l) => {
      const ks = atKeys(l).concat(atEv(l));
      ks.forEach((k, i) => {
        const C = ATC[k], ev = i === ks.length - 1, sem = atWeek(l, ev ? L.m.length : i);
        const temas = ev ? [] : L.tm[i] || [];
        const demo = f(C.demo), ilus = f(C.ilus), prac = f(C.prac);
        const s = [];
        s.push('# Audio Técnica · Nivel ' + (l + 1) + ' · Semana ' + sem + ': ' + (ev ? L.ev : L.m[i]));
        s.push('', '> Copia fiel de la plataforma (clave `' + k + '`). No se edita aquí: ver `contenido/audio-tecnica/README.md`.', '');
        s.push('**Nivel:** ' + (l + 1) + ' · ' + L.n + '  ', '**Semana:** ' + sem + (ev ? ' (evaluación del nivel)' : ' de 36'));
        if (C.obj) s.push('', '## Objetivos', '', ...C.obj.map(o => '- ' + md(o)));
        if (temas.length) s.push('', '## Temas', '', ...temas.map((t, j) => (j + 1) + '. ' + t));
        if (C.intro) s.push('', '## Presentación', '', md(C.intro));
        if (C.proyecto) s.push('', '## Proyecto práctico', '', md(C.proyecto));
        s.push('', '## Contenido teórico');
        (C.lecciones || []).forEach((x, j) => s.push('', '### Lección ' + (j + 1) + ' · ' + x.t, '', md(x.html)));
        s.push('', '## Demostraciones y recursos visuales', '');
        s.push(demo ? '### Demostración interactiva (paso «Ver»)\n\n' + md(demo) : '- Sin demostración interactiva en el paso «Ver».');
        if (ilus) s.push('', '### Esquema (paso «Leer»)', '', md(ilus));
        if (C.ej) s.push('', '## Ejemplos en la música', '', md(C.ej));
        if (C.act || prac) {
          s.push('', '## Ejercicios y actividades');
          if (C.act) s.push('', ...C.act.map((a, j) => (j + 1) + '. ' + md(a)));
          if (prac) s.push('', '### Práctica interactiva (paso «Practicar»)', '', md(prac));
        }
        s.push('', '## Evaluación · ' + (C.q || []).length + ' preguntas', '', '(Orden original; la plataforma cambia el lugar de la respuesta correcta.)');
        (C.q || []).forEach((q, j) => s.push('', (j + 1) + '. ' + md(q[0]), ...q[1].map((o, m) => '   - ' + (m === q[2] ? '✔ ' : '') + md(o)), '   - *Explicación:* ' + md(q[3])));
        if (C.res) s.push('', '## Resumen de lo aprendido', '', md(C.res));
        if (C.glos) s.push('', '## Glosario', '', ...C.glos.map(g => '- **' + g[0] + ':** ' + md(g[1])));
        s.push('', '## Entrega', '', md(C.e || ''));
        out.push({ l, k, sem, ev, t: ev ? L.ev : L.m[i], temas: temas.length, nq: (C.q || []).length, nl: (C.lecciones || []).length, demo: !!demo, ilus: !!ilus, prac: !!prac, son: /AC\(\)|AudioContext/.test(String(C.demo || '')), md: s.join('\n') + '\n' });
      });
    });
    return { out, niv: AT.map(L => L.n), obj: AT.map(L => L.obj), d: AT.map(L => L.d) };
  });
  await b.close();

  /* Controles de integridad */
  const mods = D.out.length, temas = D.out.reduce((a, x) => a + x.temas, 0);
  if (mods !== 36) throw new Error('Se esperaban 36 módulos y hay ' + mods);
  if (temas !== 207) throw new Error('Se esperaban 207 temas y hay ' + temas);
  const lecc = D.out.reduce((a, x) => a + x.nl, 0); if (lecc !== 211) throw new Error('Se esperaban 211 lecciones y hay ' + lecc);
  const archivos = { ...fuente };
  D.out.forEach(x => { archivos['nivel-' + (x.l + 1) + '/semana-' + String(x.sem).padStart(2, '0') + '.md'] = x.md; });
  const fila = x => '| ' + x.sem + ' | `' + x.k + '` | ' + x.t + (x.ev ? ' (evaluación)' : '') + ' | ' + (x.ev ? '—' : x.temas) + ' | ' + x.nl + ' | ' + x.nq + ' | ' + (x.demo ? (x.son ? 'Sí, con sonido' : 'Sí') : 'No') + ' | ' + (x.ilus ? 'Sí' : '—') + ' | ' + (x.prac ? 'Sí' : '—') + ' |';
  archivos['MAPA.md'] = ['# Audio Técnica · Mapa e inventario', '', '> Generado por `contenido/plataforma/sincronizar_audio.js` desde la plataforma. No se edita a mano.', '',
    '**' + mods + ' módulos** (3 niveles × 11 semanas + 1 evaluación), **' + temas + ' temas** en el plan y **' + lecc + ' lecciones** en los módulos (incluye 1 repaso en cada evaluación).', '',
    ...D.niv.flatMap((n, l) => ['## Nivel ' + (l + 1) + ' · ' + n, '', D.d[l], '', ...D.obj[l].map(o => '- ' + o), '',
      '| Semana | Clave | Módulo | Temas | Lecciones | Preguntas | Demostración en «Ver» | Esquema en «Leer» | Práctica interactiva |', '| --- | --- | --- | --- | --- | --- | --- | --- | --- |',
      ...D.out.filter(x => x.l === l).map(fila), ''])].join('\n');

  /* Comparar con la copia existente */
  const dif = [], nuevos = [];
  for (const [r, c] of Object.entries(archivos)) { const f = path.join(DEST, r); if (!fs.existsSync(f)) nuevos.push(r); else if (fs.readFileSync(f, 'utf8') !== c) dif.push(r); }
  console.log('Módulos:', mods, '· Temas:', temas, '· Lecciones:', lecc, '· Archivos:', Object.keys(archivos).length, '· Iguales:', Object.keys(archivos).length - dif.length - nuevos.length, '· Distintos:', dif.length, '· Nuevos:', nuevos.length);
  dif.concat(nuevos).slice(0, 40).forEach(r => console.log('  ' + (dif.includes(r) ? '≠ ' : '+ ') + r));
  if (!ESCRIBIR) { console.log(dif.length || nuevos.length ? 'VERIFICACIÓN: la copia NO coincide con la plataforma (no se escribió nada).' : 'VERIFICACIÓN: la copia coincide con la plataforma.'); process.exit(dif.length || nuevos.length ? 2 : 0); }
  if (dif.length) {
    const R = path.join(REPO, 'contenido', 'respaldo', new Date().toISOString().slice(0, 10) + '_audio-tecnica-copia', 'contenido', 'audio-tecnica');
    for (const r of dif) { const o = path.join(R, r); fs.mkdirSync(path.dirname(o), { recursive: true }); fs.copyFileSync(path.join(DEST, r), o); }
    console.log('Respaldo de la copia anterior en', path.relative(REPO, R));
  }
  for (const r of dif.concat(nuevos)) { const f = path.join(DEST, r); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, archivos[r]); }
  console.log('Escrito en', path.relative(REPO, DEST));
})().catch(e => { console.error('ERROR:', e.message); process.exit(1); });
