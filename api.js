// Conexión con la hoja de Google (app web de Apps Script).
// Reemplaza google.script.run por fetch, para que las pantallas funcionen fuera de Google.
const API_URL = 'https://script.google.com/macros/s/AKfycbzdDkotUuwY-6KmFvOzJmTk7UYrSK7Lf4OLxDNc5OqyGX1L8skEe4ersvUtXaQWn2cjzQ/exec';

function llamarApi(fn, args) {
  return fetch(API_URL, {
    method: 'POST',
    // text/plain evita la consulta previa CORS, que Apps Script no responde
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ fn: fn, args: args })
  }).catch(() => {
    throw new Error('No hay conexión con el servidor. Revisa tu internet e inténtalo de nuevo.');
  }).then(r => {
    if (!r.ok) throw new Error('El servidor respondió con un error (' + r.status + '). Inténtalo de nuevo.');
    return r.json();
  }).then(r => {
    if (!r.ok) throw new Error(r.error);
    return r.data;
  });
}

// Misma forma que google.script.run: run.withSuccessHandler(f).withFailureHandler(g).apiX(...)
const google = { script: { get run() {
  let ok = null, fail = null;
  const r = new Proxy({}, { get(t, p) {
    if (p === 'withSuccessHandler') return f => { ok = f; return r; };
    if (p === 'withFailureHandler') return f => { fail = f; return r; };
    return (...args) => {
      llamarApi(p, args).then(d => { if (ok) ok(d); }, e => { if (fail) fail(e); });
    };
  }});
  return r;
}}};
