// ── GLOBAL SEARCH (top bar) ──
// Type or scan a pallet ID, SKU, order number or customer name. Results show the answer
// right in the list (where the pallet is, order status) and clicking opens that page.
// Data comes from Supabase, so Row Level Security decides what each user can find.
const _gs = { data: null, at: 0, loading: null, hits: [], sel: 0, timer: 0 };

function _gsEsc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}

function _gsLoad(){
  if(_gs.data && Date.now()-_gs.at < 60000) return Promise.resolve(_gs.data);
  if(_gs.loading) return _gs.loading;
  const q = t => sb.from(t).select('*').limit(5000).then(r => r.data || [], () => []);
  _gs.loading = Promise.all([q('pallets'), q('orders'), role === 'admin' ? q('customers') : Promise.resolve([])])
    .then(([pallets, orders, customers]) => {
      _gs.data = { pallets, orders, customers }; _gs.at = Date.now(); _gs.loading = null; return _gs.data;
    });
  return _gs.loading;
}

function _gsCustName(id){
  if(!id) return '';
  const all = (_gs.data && _gs.data.customers.length ? _gs.data.customers : (typeof CUSTOMERS !== 'undefined' ? CUSTOMERS : []));
  const c = all.find(x => x.id === id || x.cust_id === id);
  return c ? (c.name || c.company || id) : id;
}

function _gsMatch(row, words){
  // Pallets and orders store a customer id, so add the customer name to what we search.
  const hay = (JSON.stringify(row) + ' ' + _gsCustName(row.cust_id || row.customer_id)).toLowerCase();
  return words.every(w => hay.includes(w));
}

function _gsSearch(text){
  const words = text.toLowerCase().split(/\s+/).filter(Boolean);
  const d = _gs.data, hits = [];
  if(!d || !words.length) return hits;
  d.customers.filter(c => _gsMatch(c, words)).slice(0, 4).forEach(c => hits.push({
    kind: 'Customer', title: c.name || c.id, sub: c.email || c.contact || '', page: 'customers'
  }));
  d.pallets.filter(p => _gsMatch(p, words)).slice(0, 6).forEach(p => {
    const items = p.items || [];
    const units = items.reduce((s, it) => s + (parseInt(it.totalUnits) || 0), 0);
    const skus = items.map(it => it.sku).filter(Boolean);
    const where = p.location || p.loc || p.bin || '';
    hits.push({
      kind: 'Pallet', title: 'Pallet ' + p.id + (where ? ' · ' + where : ''),
      sub: [_gsCustName(p.cust_id), skus.slice(0, 3).join(', ') + (skus.length > 3 ? ' +' + (skus.length - 3) : ''), units ? units.toLocaleString() + ' units' : ''].filter(Boolean).join(' · '),
      page: 'inventory'
    });
  });
  d.orders.filter(o => _gsMatch(o, words)).slice(0, 6).forEach(o => hits.push({
    kind: 'Order', title: 'Order ' + (o.order_number || o.po_number || o.reference || o.id),
    sub: [_gsCustName(o.cust_id || o.customer_id), String(o.status || '').replace(/_/g, ' '), o.ship_to || ''].filter(Boolean).join(' · '),
    page: role === 'customer' ? 'myorders' : 'dispatch'
  }));
  return hits;
}

function _gsRender(text){
  const box = document.getElementById('gsResults');
  if(!box) return;
  if(!text){ box.hidden = true; return; }
  const hits = _gs.hits;
  box.innerHTML = hits.length
    ? hits.map((h, i) => '<div class="gs-hit' + (i === _gs.sel ? ' on' : '') + '" role="option" data-gs="' + i + '">'
        + '<span class="gs-kind">' + _gsEsc(h.kind) + '</span>'
        + '<span class="gs-txt"><b>' + _gsEsc(h.title) + '</b><small>' + _gsEsc(h.sub) + '</small></span></div>').join('')
    : '<div class="gs-none">' + (_gs.data ? 'Nothing found for “' + _gsEsc(text) + '”' : 'Searching…') + '</div>';
  box.hidden = false;
}

function _gsOpen(i){
  const h = _gs.hits[i]; if(!h) return;
  const input = document.getElementById('gsInput');
  document.getElementById('gsResults').hidden = true;
  if(input) input.blur();
  showPage(h.page);
}

function _gsRun(){
  const input = document.getElementById('gsInput');
  const text = input ? input.value.trim() : '';
  _gs.sel = 0;
  if(!text){ _gs.hits = []; _gsRender(''); return; }
  _gsRender(text);
  _gsLoad().then(() => { if(input.value.trim() !== text) return; _gs.hits = _gsSearch(text); _gsRender(text); });
}

(function initGlobalSearch(){
  const input = document.getElementById('gsInput'), box = document.getElementById('gsResults');
  if(!input || !box) return;
  input.addEventListener('focus', () => { _gsLoad(); if(input.value.trim()) _gsRender(input.value.trim()); });
  input.addEventListener('input', () => { clearTimeout(_gs.timer); _gs.timer = setTimeout(_gsRun, 150); });
  input.addEventListener('keydown', e => {
    if(e.key === 'ArrowDown' || e.key === 'ArrowUp'){
      e.preventDefault();
      if(!_gs.hits.length) return;
      _gs.sel = (_gs.sel + (e.key === 'ArrowDown' ? 1 : -1) + _gs.hits.length) % _gs.hits.length;
      _gsRender(input.value.trim());
    } else if(e.key === 'Enter'){
      e.preventDefault();
      // A barcode scanner types the code then presses Enter: search right away, then open the first hit.
      clearTimeout(_gs.timer);
      const text = input.value.trim(); if(!text) return;
      _gsLoad().then(() => { _gs.hits = _gsSearch(text); if(_gs.hits.length) _gsOpen(_gs.sel < _gs.hits.length ? _gs.sel : 0); else _gsRender(text); });
    } else if(e.key === 'Escape'){ box.hidden = true; input.blur(); }
  });
  box.addEventListener('mousedown', e => { const el = e.target.closest('[data-gs]'); if(el){ e.preventDefault(); _gsOpen(+el.dataset.gs); } });
  document.addEventListener('click', e => { if(!e.target.closest('#gsWrap')) box.hidden = true; });
  document.addEventListener('keydown', e => {
    if(e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){ e.preventDefault(); input.focus(); }
  });
})();
