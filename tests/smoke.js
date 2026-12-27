// Browser smoke test with a fake Supabase backend (no real data touched).
// Logs in as admin, employee and customer, opens every page in the nav, and
// checks the invite/reset link shows the set-password screen.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const nm = path.join(root, 'node_modules');
const libs = {
  'cdn.jsdelivr.net/npm/@supabase/supabase-js@2': path.join(nm, '@supabase/supabase-js/dist/umd/supabase.js'),
};
const b64 = o => Buffer.from(JSON.stringify(o)).toString('base64url');
const jwt = 'x.' + b64({ sub: 'u1', role: 'authenticated', exp: 4102444800 }) + '.y';
const user = { id: 'u1', email: 'test@example.com', aud: 'authenticated', role: 'authenticated' };

async function openPortal(browser, profile, hash = '', tables = {}) {
  const page = await browser.newPage({ viewport: { width: 1400, height: 900 } });
  const errors = []; let where = 'load';
  page.on('pageerror', e => errors.push(`[${where}] ${e.message}`));
  page.on('dialog', d => d.dismiss());
  await page.route('**/*', route => {
    const req = route.request(), u = new URL(req.url()), key = u.host + u.pathname;
    if (libs[key]) return route.fulfill({ path: libs[key], contentType: 'text/javascript' });
    if (u.host.endsWith('.supabase.co')) {
      const single = (req.headers()['accept'] || '').includes('object');
      if (u.pathname.startsWith('/auth/v1/token')) return route.fulfill({ json: { access_token: jwt, token_type: 'bearer', expires_in: 3600, expires_at: 4102444800, refresh_token: 'r', user } });
      if (u.pathname.startsWith('/auth/v1/user')) return route.fulfill({ json: user });
      if (u.pathname.startsWith('/auth/v1/')) return route.fulfill({ json: {} });
      if (u.pathname.startsWith('/rest/v1/profiles')) return route.fulfill({ json: single ? profile : [profile] });
      const rows = tables[u.pathname.split('/').pop()];
      if (rows && rows.status) return route.fulfill({ status: rows.status, json: { message: 'simulated failure' } });
      if (rows) return route.fulfill({ json: single ? rows[0] : rows });
      if (u.pathname.startsWith('/rest/v1/')) return route.fulfill({ json: single ? {} : [] });
      return route.fulfill({ json: {} });
    }
    if (u.host === 'portal.test') {
      const f = path.join(root, u.pathname === '/' ? 'index.html' : decodeURIComponent(u.pathname));
      if (fs.existsSync(f)) return route.fulfill({ path: f });
      errors.push(`[${where}] 404 ${u.pathname}`);
      return route.fulfill({ status: 404, body: '' });
    }
    return route.fulfill({ body: '' }); // fonts, barcode lib etc.
  });
  await page.goto('http://portal.test/' + hash);
  await page.waitForTimeout(600);
  return { page, errors, setWhere: w => (where = w) };
}

(async () => {
  const browser = await chromium.launch();
  let failed = 0;
  const check = (ok, msg) => { console.log(`${ok ? '✓' : '✗'} ${msg}`); if (!ok) failed++; };
  // Pages already broken before the feature-folder restructure. Fix them, then delete the entry.
  const KNOWN_BROKEN = {
    twilio: 'TWILIO_CONFIG is never defined (lost in an earlier refactor)',
    pricing: 'crashes when there are no customers (CUSTOMERS[0].id)',
  };
  const knownSeen = new Set();

  for (const [role, cust] of [['admin', null], ['employee', null], ['customer', 'platinum_financial_g_2420']]) {
    const { page, errors, setWhere } = await openPortal(browser, { id: 'u1', role, full_name: 'Test', customer_id: cust, active: true });
    setWhere('login');
    await page.fill('#lgEmail', 'test@example.com');
    await page.fill('#lgPass', 'secret123');
    await page.click('#lgBtn');
    await page.waitForSelector('#app', { state: 'visible', timeout: 5000 }).catch(() => {});
    check(await page.isVisible('#app'), `${role}: logs in`);
    // Every page the router knows (not just the ones in this role's nav).
    const ids = await page.evaluate(() => [...showPage.toString().match(/fns\s*=\s*\{([^}]*)\}/)[1].matchAll(/(\w+)\s*:/g)].map(m => m[1]));
    for (const id of ids) {
      setWhere(id);
      const before = errors.length;
      await page.evaluate(i => showPage(i), id).catch(e => errors.push(`[${id}] ${e.message}`));
      await page.waitForTimeout(250);
      if (KNOWN_BROKEN[id] && errors.length > before) { errors.splice(before); knownSeen.add(id); }
    }
    check(errors.length === 0, `${role}: ${ids.length} pages open without errors${errors.length ? '\n    ' + errors.join('\n    ') : ''}`);
    await page.close();
  }

  { // dashboard shows real numbers from the database (it used to read empty placeholder lists)
    const items = units => [{ sku: 'SKU-1', cartonDesc: 'Accent Table', totalUnits: String(units) }];
    const tables = {
      pallets: [{ id: 'p1', truck_id: 't1', cust_id: 'c1', items: items(40) }, { id: 'p2', truck_id: 't1', cust_id: 'c1', items: items(25) }],
      trucks: [{ id: 't1', name: 'Truck 1', cust_id: 'c1', date: '2026-11-01' }],
      orders: [{ id: 'o1', status: 'pending' }, { id: 'o2', status: 'picked_up' }],
      invoices: [{ total: 120.5, status: 'due' }, { total: 99, status: 'paid' }],
    };
    const { page, errors } = await openPortal(browser, { id: 'u1', role: 'customer', customer_id: 'c1', active: true }, '', tables);
    await page.fill('#lgEmail', 'test@example.com'); await page.fill('#lgPass', 'secret123'); await page.click('#lgBtn');
    await page.waitForFunction(() => { const t = document.getElementById('dashPallets')?.textContent; return t && t !== '…'; }, null, { timeout: 15000 }).catch(() => {});
    const got = await page.evaluate(() => ['dashPallets', 'dashUnits', 'dashOrders', 'dashBalance'].map(id => document.getElementById(id)?.textContent.trim()));
    check(JSON.stringify(got) === JSON.stringify(['2', '65', '1', '$120.50']), `dashboard shows real counts (got ${got.join(', ')})`);
    check(errors.length === 0, `dashboard: no errors${errors.length ? ' ' + errors.join('; ') : ''}`);
    await page.close();
  }

  { // dashboard shows a retry instead of hanging when the database errors
    const { page } = await openPortal(browser, { id: 'u1', role: 'customer', customer_id: 'c1', active: true }, '', { pallets: { status: 500 } });
    await page.fill('#lgEmail', 'test@example.com'); await page.fill('#lgPass', 'secret123'); await page.click('#lgBtn');
    await page.waitForSelector('[data-dash-retry]', { timeout: 15000 }).catch(() => {});
    check(await page.isVisible('[data-dash-retry]'), 'dashboard shows Retry when loading fails');
    await page.close();
  }

  { // top bar search finds a pallet by customer name and SKU, and Enter opens its page
    const tables = {
      customers: [{ id: 'c1', name: 'Chefman' }],
      pallets: [{ id: 'P-77', cust_id: 'c1', location: 'A-01-1', items: [{ sku: 'CM-AF-01', totalUnits: '120' }] }],
      orders: [{ id: 'o9', order_number: 'FBA19HZ1', status: 'pending', cust_id: 'c1' }],
    };
    const { page, errors } = await openPortal(browser, { id: 'u1', role: 'admin', full_name: 'Test', active: true }, '', tables);
    await page.fill('#lgEmail', 'test@example.com'); await page.fill('#lgPass', 'secret123'); await page.click('#lgBtn');
    await page.waitForSelector('#app', { state: 'visible', timeout: 5000 });
    await page.fill('#gsInput', 'chefman af-01');
    await page.waitForSelector('.gs-hit', { timeout: 5000 }).catch(() => {});
    const hits = await page.$$eval('.gs-hit', els => els.map(e => e.textContent));
    check(hits.length === 1 && /P-77/.test(hits[0]) && /A-01-1/.test(hits[0]), `search finds the pallet with its location (got ${JSON.stringify(hits)})`);
    await page.press('#gsInput', 'Enter');
    await page.waitForTimeout(400);
    check(await page.evaluate(() => document.getElementById('nv-inventory')?.classList.contains('on')), 'Enter on a pallet opens Inventory');
    check(errors.length === 0, `search: no errors${errors.length ? ' ' + errors.join('; ') : ''}`);
    await page.close();
  }

  { // deactivated account is refused
    const { page } = await openPortal(browser, { id: 'u1', role: 'customer', customer_id: 'x', active: false });
    await page.fill('#lgEmail', 'test@example.com'); await page.fill('#lgPass', 'secret123'); await page.click('#lgBtn');
    await page.waitForTimeout(1200);
    check(!(await page.isVisible('#app')) && /deactivated/.test(await page.textContent('#lgErr')), 'deactivated account cannot log in');
    await page.close();
  }

  for (const type of ['recovery', 'invite']) { // email links show set-password, not auto login
    const hash = `#access_token=${jwt}&refresh_token=r&expires_in=3600&expires_at=4102444800&token_type=bearer&type=${type}`;
    const { page, errors } = await openPortal(browser, { id: 'u1', role: 'admin', active: true }, hash);
    await page.waitForSelector('#newPwInput', { timeout: 5000 }).catch(() => {});
    check(await page.isVisible('#newPwInput') && !(await page.isVisible('#app')), `${type} link shows set-password screen`);
    check(errors.length === 0, `${type} link: no errors${errors.length ? ' ' + errors.join('; ') : ''}`);
    await page.close();
  }

  for (const id of Object.keys(KNOWN_BROKEN)) console.log(knownSeen.has(id) ? `⚠ known broken page "${id}": ${KNOWN_BROKEN[id]}` : `✓ "${id}" works now: remove it from KNOWN_BROKEN`);
  await browser.close();
  console.log(failed ? `\n${failed} check(s) failed` : '\nAll smoke checks passed');
  process.exit(failed ? 1 : 0);
})();
