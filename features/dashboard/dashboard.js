// ── DASHBOARD ──
// Snapshot of pallets, units, open orders and balance due, loaded live from
// Supabase. Customers only ever receive their own rows (enforced by RLS);
// the extra cust_id filters below just keep the admin query tidy.

const DASH_OPEN_ORDER_DONE = ['picked_up', 'shipped', 'cancelled', 'disposed'];

function _dashEsc(s){
  return String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

// Same unit count the Inventory page uses (shared/inventory-grid.js).
function _dashPalletUnits(p){
  return (Array.isArray(p.items) ? p.items : []).reduce((s, it) => s + (parseInt(it.totalUnits) || 0), 0);
}

function pgDash(){
  setTimeout(loadDashboard, 0);
  const sub = role==='customer' ? 'Your inventory and billing at a glance' : 'Warehouse snapshot across all customers';
  const stat = (id, label) => `<div class="stat"><div class="stat-lbl">${label}</div><div class="stat-val" id="${id}">…</div><div id="${id}Tag"></div></div>`;
  return `
  <div class="pg-head"><div class="pg-title">Dashboard</div><div class="pg-sub">${sub}</div></div>
  <div class="stats">
    ${stat('dashPallets','Pallets in storage')}
    ${stat('dashUnits','Units in storage')}
    ${stat('dashOrders','Open orders')}
    ${stat('dashBalance','Balance due')}
  </div>
  <div class="two-col">
    <div>
      <div class="card">
        <div class="card-head"><span class="card-title">Recent Trucks</span><button class="btn" data-dash-go="${role==='customer'?'inventory':'entry'}">View All</button></div>
        <div style="overflow-x:auto"><table><thead><tr><th>Truck</th>${role==='customer'?'':'<th>Customer</th>'}<th>Received</th><th>Pallets</th><th>Units</th></tr></thead>
        <tbody id="dashTrucks"><tr><td colspan="5" style="color:var(--ink3)">Loading…</td></tr></tbody></table></div>
      </div>
    </div>
    <div>
      <div class="card">
        <div class="card-head"><span class="card-title">Top Items</span></div>
        <div id="dashTopItems" style="padding:12px 16px;color:var(--ink3)">Loading…</div>
      </div>
    </div>
  </div>`;
}

async function loadDashboard(){
  try { await _loadDashboard(); }
  catch(e){ _dashFailed(e.message || 'network error'); }
}

function _dashFailed(msg){
  ['dashPallets','dashUnits','dashOrders','dashBalance'].forEach(id => {
    const el = document.getElementById(id); if(el) el.textContent = '—';
  });
  const tag = document.getElementById('dashPalletsTag');
  if(tag) tag.innerHTML = '<span class="tag tr" style="cursor:pointer" data-dash-retry="1">Couldn\'t load · Retry</span>';
  showToast('Could not load dashboard: ' + msg);
}

async function _loadDashboard(){
  const custFilter = q => (role==='customer' && currentCustId) ? q.eq('cust_id', currentCustId) : q;
  const [palletsRes, trucksRes, ordersRes, invoicesRes] = await Promise.all([
    custFilter(sb.from('pallets').select('id,truck_id,cust_id,items')).range(0, 9999),
    custFilter(sb.from('trucks').select('id,name,cust_id,date')).order('date', {ascending:false}),
    custFilter(sb.from('orders').select('id,status')),
    (role==='customer' && currentCustId
      ? sb.from('invoices').select('total,status').eq('customer_id', currentCustId)
      : sb.from('invoices').select('total,status')),
  ]);
  if(!document.getElementById('dashPallets')) return; // user navigated away

  const failed = [palletsRes, trucksRes, ordersRes, invoicesRes].find(r => r.error);
  if(failed){ _dashFailed(failed.error.message); return; }
  const pallets = palletsRes.data || [], trucks = trucksRes.data || [];
  const orders = ordersRes.data || [], invoices = invoicesRes.data || [];

  // stats
  const unitsByTruck = {}, palletsByTruck = {};
  let totalUnits = 0;
  pallets.forEach(p => {
    const u = _dashPalletUnits(p);
    totalUnits += u;
    unitsByTruck[p.truck_id] = (unitsByTruck[p.truck_id] || 0) + u;
    palletsByTruck[p.truck_id] = (palletsByTruck[p.truck_id] || 0) + 1;
  });
  const trucksWithStock = trucks.filter(t => palletsByTruck[t.id]).length;
  const openOrders = orders.filter(o => !DASH_OPEN_ORDER_DONE.includes(o.status)).length;
  const unpaid = invoices.filter(i => i.status==='due' || i.status==='overdue');
  const balance = unpaid.reduce((s, i) => s + (Number(i.total) || 0), 0);
  const overdue = invoices.some(i => i.status==='overdue');

  const set = (id, val, tag) => {
    document.getElementById(id).innerHTML = val;
    document.getElementById(id + 'Tag').innerHTML = tag || '';
  };
  set('dashPallets', pallets.length.toLocaleString(), `<span class="tag tb">From ${trucksWithStock} truck${trucksWithStock===1?'':'s'}</span>`);
  set('dashUnits', totalUnits.toLocaleString(), '<span class="tag tg"><span class="dot" style="background:var(--green)"></span>In warehouse</span>');
  set('dashOrders', openOrders.toLocaleString(), `<span class="tag to" style="cursor:pointer" data-dash-go="${role==='customer'?'myorders':'dispatch'}">View orders →</span>`);
  set('dashBalance', `<span style="color:${balance>0?'var(--red)':'inherit'}">${fmt(balance)}</span>`,
      balance>0 ? `<span class="tag tr" style="cursor:pointer" data-dash-go="invoices">${overdue?'Overdue · ':''}View invoices →</span>` : '<span class="tag tg">All paid</span>');

  // recent trucks
  const custName = id => (CUSTOMERS.find(c => c.id===id)?.name) || id || '—';
  const recent = trucks.filter(t => palletsByTruck[t.id]).slice(0, 6);
  document.getElementById('dashTrucks').innerHTML = recent.length ? recent.map(t => `<tr>
      <td><strong>${_dashEsc(t.name || t.id)}</strong></td>
      ${role==='customer' ? '' : `<td>${_dashEsc(custName(t.cust_id))}</td>`}
      <td style="font-size:12px;color:var(--ink3)">${_dashEsc(t.date || '—')}</td>
      <td>${palletsByTruck[t.id]}</td>
      <td>${(unitsByTruck[t.id] || 0).toLocaleString()}</td>
    </tr>`).join('')
    : `<tr><td colspan="5" style="color:var(--ink3)">No trucks received yet</td></tr>`;

  // top items by units
  const items = {};
  pallets.forEach(p => (Array.isArray(p.items) ? p.items : []).forEach(it => {
    const key = it.sku || it.upc || it.cartonDesc;
    if(!key) return;
    items[key] ||= { name: it.cartonDesc || it.desc || key, sku: it.sku || it.upc || '', units: 0 };
    items[key].units += parseInt(it.totalUnits) || 0;
  }));
  const top = Object.values(items).sort((a, b) => b.units - a.units).slice(0, 6);
  const max = top[0]?.units || 1;
  document.getElementById('dashTopItems').outerHTML = top.length ? `<div id="dashTopItems">${top.map(u => `
      <div style="padding:10px 16px;border-bottom:1px solid var(--border)">
        <div style="font-size:12px;font-weight:600;margin-bottom:2px">${_dashEsc(u.name)}</div>
        <div style="font-size:11px;color:var(--ink3);margin-bottom:5px">${_dashEsc(u.sku)}</div>
        <div class="qb-wrap"><span class="qb-n">${u.units.toLocaleString()}</span><div class="qb"><div class="qb-fill" style="width:${Math.round(u.units/max*100)}%"></div></div></div>
      </div>`).join('')}</div>`
    : `<div id="dashTopItems" style="padding:12px 16px;color:var(--ink3)">No items in storage</div>`;
}

// One delegated handler for the dashboard's links (no inline onclick strings).
document.addEventListener('click', e => {
  const el = e.target.closest('[data-dash-go]');
  if(el) showPage(el.dataset.dashGo);
  if(e.target.closest('[data-dash-retry]')) loadDashboard();
});
