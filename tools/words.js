// For tools/pictures-iphone.sh: says six words in a row in Hanging by a Thread, and counts how often the box lost the keyboard in between
(() => { let words = 0, closed = 0; setInterval(() => {
  const m = mp.current(), h = m.head, field = document.querySelector('.mp-next input');
  if (h.snap) { const on = [...document.querySelectorAll('.btn')].find(b => b.textContent === 'Next thread'); if (on) on.click(); return; }
  if (!field || h.phase !== 'play' || h.turn !== m.me || !document.querySelector('.mp-over').hidden) return;
  if (document.activeElement !== field) { field.focus(); return; }
  field.onblur ||= () => closed++;
  const used = h.words.map(x => x.w), L = mp.links, last = used[used.length - 1];
  const word = [...(L.known.get(last) || []), ...(L.more.get(last) || [])].find(w => !used.includes(w) && L.after(w).some(x => !used.includes(x)));
  document.querySelector('.mp-sub').textContent = words + ' words, closed ' + closed;
  if (word && words < 6) { words++; field.value = word; field.form.requestSubmit(); }
}, 1500); })()
