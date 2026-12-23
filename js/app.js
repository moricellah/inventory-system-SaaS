/* SHELF CONTROL — SIMPLE TEST VERSION
   Uses the existing Supabase tables and record_inventory_transaction RPC. */
(() => {
  const state = { page: 'dashboard', user: null, items: [], categories: [], brands: [], packages: [], stock: [], staff: [], history: [] };
  const app = document.getElementById('app');
  const $ = (selector, root = document) => root.querySelector(selector);
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const num = value => Number(value || 0).toLocaleString('en-PH', { maximumFractionDigits: 3 });
  const date = value => value ? new Intl.DateTimeFormat('en-PH', { dateStyle:'medium', timeStyle:'short' }).format(new Date(value)) : '—';
  function toast(message) { const el = $('#toast'); el.textContent = message; el.classList.add('show'); clearTimeout(toast.timer); toast.timer = setTimeout(() => el.classList.remove('show'), 3000); }
  function errorMessage(error) { return error?.message || 'Something went wrong. Please try again.'; }

  function renderLogin(message = '') {
    app.innerHTML = `<main class="login-screen"><form class="login-card" id="loginForm"><div class="brand-mark" style="margin-bottom:18px">S</div><h1>Shelf Control</h1><p>Morina's Coffee &amp; Pizza Bar · Bonifacio</p><div class="field"><label>Email address</label><input id="email" type="email" autocomplete="username" required></div><div class="field"><label>Password</label><input id="password" type="password" autocomplete="current-password" required></div><div class="login-error">${esc(message)}</div><button class="btn primary" type="submit" id="loginButton">Sign in</button></form></main>`;
  }

  async function verifyUser() {
    const { data: { user }, error } = await supabaseClient.auth.getUser();
    if (error || !user) return false;
    const result = await supabaseClient.from('management_users').select('id,full_name,role,is_active').eq('auth_user_id', user.id).eq('is_active', true).maybeSingle();
    if (result.error || !result.data) { await supabaseClient.auth.signOut(); return false; }
    state.user = result.data;
    return true;
  }

  async function loadData() {
    const requests = await Promise.all([
      supabaseClient.from('inventory_items').select('*').eq('is_active', true).order('item_name'),
      supabaseClient.from('categories').select('*').eq('is_active', true).order('category_name'),
      supabaseClient.from('brands').select('*').eq('is_active', true).order('brand_name'),
      supabaseClient.from('item_packages').select('*').eq('is_active', true).order('package_name'),
      supabaseClient.from('inventory_current_stock').select('*').order('item_name'),
      supabaseClient.from('staff_members').select('id,full_name').eq('is_active', true).order('full_name'),
      supabaseClient.from('inventory_transactions').select('*,inventory_items(item_name,base_unit)').order('created_at', {ascending:false}).limit(100)
    ]);
    const failed = requests.find(r => r.error);
    if (failed) throw failed.error;
    [state.items,state.categories,state.brands,state.packages,state.stock,state.staff,state.history] = requests.map(r => r.data || []);
  }

  function stockFor(itemId) { return state.stock.find(s => s.item_id === itemId) || {}; }
  function itemName(id) { return state.items.find(i => i.id === id)?.item_name || 'Unknown item'; }
  function categoryName(id) { return state.categories.find(c => c.id === id)?.category_name || 'Uncategorized'; }
  function brandName(id) { return state.brands.find(b => b.id === id)?.brand_name || ''; }
  function stockStatus(item) { const qty = Number(stockFor(item.id).current_stock || 0); if (qty <= 0) return '<span class="pill out">Out of stock</span>'; if (qty <= Number(item.minimum_stock || 0)) return '<span class="pill low">Low stock</span>'; return '<span class="pill">In stock</span>'; }

  function layout(content) {
    app.innerHTML = `<div class="shell"><aside class="sidebar"><div class="brand"><div class="brand-mark">S</div><div><h1>shelf control</h1><small>INVENTORY TRACKER</small></div></div><div class="location">● &nbsp; Morina's Coffee &amp; Pizza Bar<br><span style="padding-left:17px">Bonifacio Branch</span></div><nav class="nav"><div class="nav-label">WORKSPACE</div><button data-page="dashboard" class="${state.page==='dashboard'?'active':''}"><span class="ico">▦</span>Dashboard</button><button data-page="inventory" class="${state.page==='inventory'?'active':''}"><span class="ico">▤</span>Inventory</button><button data-page="transactions" class="${state.page==='transactions'?'active':''}"><span class="ico">↕</span>Stock transactions</button></nav><div class="side-bottom">Signed in as<br><strong style="color:var(--text)">${esc(state.user?.full_name || 'Management')}</strong><br><button class="btn" id="signOut" data-action="signOut" style="margin-top:12px">Sign out</button></div></aside><main class="main"><header class="topbar"><span>Workspace / <strong>${state.page==='dashboard'?'Dashboard':state.page==='inventory'?'Inventory':'Stock transactions'}</strong></span><span>${new Date().toLocaleDateString('en-PH',{weekday:'short',month:'short',day:'numeric',year:'numeric'})}</span></header><section class="content">${content}</section></main></div>`;
  }

  function dashboard() {
    const low = state.items.filter(i => Number(stockFor(i.id).current_stock || 0) <= Number(i.minimum_stock || 0));
    const recent = state.history.slice(0,8);
    layout(`<div class="page-head"><div><div class="eyebrow">OVERVIEW</div><h2>Inventory at a glance.</h2><p>Your current stock position and latest movements.</p></div><div class="actions"><button class="btn" data-page="inventory">View inventory</button><button class="btn primary" data-action="new-transaction">+ Record movement</button></div></div><div class="grid"><div class="stat"><div class="stat-label">Active inventory items</div><div class="stat-value">${state.items.length}</div><div class="stat-note">Items in your catalog</div></div><div class="stat"><div class="stat-label">Low / out of stock</div><div class="stat-value ${low.length?'low-text':''}">${low.length}</div><div class="stat-note">At or below minimum level</div></div><div class="stat"><div class="stat-label">Stock records</div><div class="stat-value">${state.stock.length}</div><div class="stat-note">Items with stock balances</div></div><div class="stat"><div class="stat-label">Recent transactions</div><div class="stat-value">${state.history.length}</div><div class="stat-note">Latest 100 records</div></div></div><div class="panel"><div class="panel-head"><h3>Items needing attention</h3><button class="btn" data-page="inventory">Open inventory</button></div>${low.length?tableItems(low.slice(0,8)):'<div class="empty">Everything is above its minimum stock level.</div>'}</div><div class="panel"><div class="panel-head"><h3>Recent stock activity</h3><button class="btn" data-page="transactions">View history</button></div>${historyTable(recent)}</div>`);
  }

  function tableItems(items) {
    return `<div class="table-wrap"><table><thead><tr><th>Item</th><th>Category</th><th>Current stock</th><th>Minimum</th><th>Status</th></tr></thead><tbody>${items.map(i=>{const s=stockFor(i.id);return `<tr><td><span class="item-name">${esc(i.item_name)}</span><span class="subtext">${esc(brandName(i.brand_id))}</span></td><td>${esc(categoryName(i.category_id))}</td><td><strong>${num(s.current_stock)} ${esc(i.base_unit)}</strong></td><td>${num(i.minimum_stock)} ${esc(i.base_unit)}</td><td>${stockStatus(i)}</td></tr>`}).join('')}</tbody></table></div>`;
  }

  function inventoryPage() {
    layout(`<div class="page-head"><div><div class="eyebrow">CATALOG</div><h2>Inventory.</h2><p>Manage your items and see their current stock.</p></div><div class="actions"><button class="btn" data-action="refresh">↻ Refresh</button><button class="btn primary" data-action="add-item">+ Add item</button></div></div><div class="panel"><div class="toolbar"><input id="itemSearch" placeholder="Search item or brand…"><select id="categoryFilter"><option value="">All categories</option>${state.categories.map(c=>`<option value="${c.id}">${esc(c.category_name)}</option>`).join('')}</select><select id="stationFilter"><option value="">All stations</option><option>KITCHEN</option><option>BAR</option><option>NON-FOOD SUPPLIES</option></select></div><div id="inventoryTable">${inventoryTable(state.items)}</div></div>`);
  }

  function inventoryTable(items) {
    if (!items.length) return '<div class="empty">No matching inventory items.</div>';
    return `<div class="table-wrap"><table><thead><tr><th>Item</th><th>Category</th><th>Station</th><th>Current stock</th><th>Minimum</th><th>Status</th><th>Actions</th></tr></thead><tbody>${items.map(i=>{const s=stockFor(i.id);return `<tr><td><span class="item-name">${esc(i.item_name)}</span><span class="subtext">${esc(brandName(i.brand_id))}</span></td><td>${esc(categoryName(i.category_id))}</td><td>${esc(i.station||'—')}</td><td><strong>${num(s.current_stock)} ${esc(i.base_unit)}</strong></td><td>${num(i.minimum_stock)} ${esc(i.base_unit)}</td><td>${stockStatus(i)}</td><td><div class="table-actions"><button data-action="edit-item" data-id="${i.id}">Edit</button><button data-action="packages" data-id="${i.id}">Packages</button><button data-action="archive-item" data-id="${i.id}">Archive</button></div></td></tr>`}).join('')}</tbody></table></div>`;
  }

  function historyTable(entries) {
    if (!entries.length) return '<div class="empty">No transactions recorded yet.</div>';
    return `<div class="table-wrap"><table><thead><tr><th>Date</th><th>Item</th><th>Movement</th><th>Quantity change</th><th>Staff</th><th>Reason</th><th>Management actions</th></tr></thead><tbody>${entries.map(t=>{const item=t.inventory_items||{};const positive=Number(t.quantity_change)>=0;return `<tr><td>${date(t.created_at)}</td><td><span class="item-name">${esc(item.item_name||itemName(t.item_id))}</span></td><td>${esc(t.transaction_type)}</td><td class="${positive?'good-text':'low-text'}"><strong>${positive?'+':''}${num(t.quantity_change)} ${esc(item.base_unit||'')}</strong></td><td>${esc(t.staff_name_snapshot||'—')}</td><td>${esc((t.reason||'').replaceAll('_',' ')||'—')}</td><td><div class="table-actions"><button data-action="edit-transaction" data-id="${t.id}">Edit</button><button class="danger" data-action="delete-transaction" data-id="${t.id}">Delete</button></div></td></tr>`}).join('')}</tbody></table></div>`;
  }

  function transactionsPage() {
    layout(`<div class="page-head"><div><div class="eyebrow">STOCK MOVEMENT</div><h2>Stock transactions.</h2><p>Every delivery and stock movement is saved to your database.</p></div><div class="actions"><button class="btn" data-action="refresh">↻ Refresh</button><button class="btn primary" data-action="new-transaction">+ New transaction</button></div></div><div class="panel"><div class="panel-head"><h3>Transaction history</h3><span class="muted">Latest ${state.history.length} records</span></div>${historyTable(state.history)}</div>`);
  }

  function render() { if(state.page==='inventory') inventoryPage(); else if(state.page==='transactions') transactionsPage(); else dashboard(); }

  function openModal(title, subtitle, body, submitLabel='Save') {
    const existing = $('#modalBackdrop'); if(existing) existing.remove();
    document.body.insertAdjacentHTML('beforeend', `<div class="modal-backdrop" id="modalBackdrop"><form class="modal" id="modalForm"><h3>${title}</h3><p>${subtitle}</p>${body}<div class="error" id="modalError"></div><div class="modal-actions"><button type="button" class="btn" data-action="close-modal">Cancel</button><button class="btn primary" type="submit">${submitLabel}</button></div></form></div>`);
  }

  function itemForm(item=null) {
    const isEdit=!!item;
    openModal(isEdit?'Edit inventory item':'Add inventory item','Enter the item details. Use the unit your team actually counts.',`<div class="form-grid"><div class="field span-2"><label>Item name *</label><input name="item_name" required maxlength="150" value="${esc(item?.item_name||'')}"></div><div class="field"><label>Category *</label><select name="category_id" required><option value="">Choose category</option>${state.categories.map(c=>`<option value="${c.id}" ${item?.category_id===c.id?'selected':''}>${esc(c.category_name)}</option>`).join('')}</select></div><div class="field"><label>Brand</label><select name="brand_id"><option value="">No brand / not applicable</option>${state.brands.map(b=>`<option value="${b.id}" ${item?.brand_id===b.id?'selected':''}>${esc(b.brand_name)}</option>`).join('')}</select></div><div class="field"><label>Station</label><select name="station"><option value="KITCHEN" ${item?.station==='KITCHEN'?'selected':''}>Kitchen</option><option value="BAR" ${item?.station==='BAR'?'selected':''}>Bar</option><option value="NON-FOOD SUPPLIES" ${item?.station==='NON-FOOD SUPPLIES'?'selected':''}>Non-food supplies</option></select></div><div class="field"><label>Base unit *</label><select name="base_unit" required><option value="">Choose unit</option>${['kg','g','L','ml','pcs','box','pack','bottle','can'].map(u=>`<option ${item?.base_unit===u?'selected':''}>${u}</option>`).join('')}</select></div><div class="field"><label>Minimum stock</label><input name="minimum_stock" type="number" min="0" step="0.001" value="${esc(item?.minimum_stock??0)}"></div><div class="field span-2"><label>Description / notes</label><textarea name="description">${esc(item?.description||'')}</textarea></div></div>`,isEdit?'Save changes':'Add item');
    $('#modalForm').dataset.mode=isEdit?'edit-item':'add-item'; if(isEdit) $('#modalForm').dataset.id=item.id;
  }

  async function packageModal(itemId) {
    const item=state.items.find(i=>i.id===itemId); if(!item)return;
    const packages=state.packages.filter(p=>p.item_id===itemId);
    openModal(`Packages · ${esc(item.item_name)}`,'Set how a delivered package converts to the inventory base unit.',`<div class="panel" style="padding:12px;margin-bottom:14px"><strong>Base unit: ${esc(item.base_unit)}</strong><div class="muted" style="margin-top:4px;font-size:12px">Example: one 25 kg sack = 25 ${esc(item.base_unit)} if the base unit is kg.</div></div><div class="field"><label>Existing package options</label>${packages.length?packages.map(p=>`<div style="display:flex;justify-content:space-between;gap:10px;padding:8px 0;border-bottom:1px solid var(--border)"><span>${esc(p.package_name)} · ${num(p.base_quantity)} ${esc(item.base_unit)}</span><button type="button" class="btn danger" data-action="deactivate-package" data-id="${p.id}" style="padding:5px 8px">Remove</button></div>`).join(''):'<span class="muted">No package options yet.</span>'}</div><div class="form-grid"><div class="field"><label>Package name *</label><input name="package_name" placeholder="e.g. 1 kg bag" required></div><div class="field"><label>Package size (base unit) *</label><input name="base_quantity" type="number" min="0.001" step="0.001" placeholder="e.g. 1" required></div></div><input type="hidden" name="item_id" value="${item.id}">`,`Add package`);
    $('#modalForm').dataset.mode='add-package';
  }

  async function transactionModal() {
    if(!state.items.length) return toast('Add an inventory item first.');
    openModal('Record stock movement','Choose the item, movement type, and staff member responsible.',`<div class="form-grid"><div class="field span-2"><label>Movement type *</label><select name="transaction_type" required><option value="STOCK_IN">Stock in · Delivery received</option><option value="STOCK_OUT">Stock out · Expired / damaged / missing</option><option value="OPENED">Package opened for use</option></select></div><div class="field span-2"><label>Inventory item *</label><select name="item_id" id="txItem" required><option value="">Choose item</option>${state.items.map(i=>`<option value="${i.id}">${esc(i.item_name)} (${esc(i.base_unit)})</option>`).join('')}</select></div><div class="field"><label>Staff member *</label><select name="staff_member_id" required><option value="">Select staff</option>${state.staff.map(s=>`<option value="${s.id}">${esc(s.full_name)}</option>`).join('')}</select></div><div class="field"><label>Package *</label><select name="package_id" id="txPackage"><option value="">Select item first</option></select></div><div class="field" id="packageCountField"><label>Number of packages received *</label><input name="package_count" type="number" min="1" step="1" value="1"></div><div class="field" id="quantityField"><label>Quantity to deduct (base unit) *</label><input name="quantity" type="number" min="0.001" step="0.001"></div><div class="field"><label>Reason (stock-out only)</label><select name="reason"><option value="">Not applicable</option><option value="EXPIRED">Expired</option><option value="DAMAGED">Damaged</option><option value="MISSING">Missing</option><option value="OTHER">Other</option></select></div><div class="field span-2"><label>Notes</label><textarea name="notes" placeholder="Optional details"></textarea></div></div>`,`Save transaction`);
    $('#modalForm').dataset.mode='transaction'; updateTransactionFields();
  }

  function editTransactionModal(id) {
    const transaction = state.history.find(t => t.id === id);
    if (!transaction) return toast('Transaction not found.');
    const item = transaction.inventory_items || {};
    const unit = item.base_unit || state.items.find(i => i.id === transaction.item_id)?.base_unit || '';
    const reasons = ['EXPIRED','DAMAGED','MISSING','OTHER','OPENED_FOR_USE'];
    openModal('Edit transaction history','Correct the recorded quantity, staff member, reason, or notes. The stock balance will update automatically.',
      `<div class="form-grid">
        <div class="field span-2"><label>Inventory item</label><input value="${esc(item.item_name || itemName(transaction.item_id))}" disabled></div>
        <div class="field"><label>Movement type</label><input value="${esc(transaction.transaction_type)}" disabled></div>
        <div class="field"><label>Quantity change (${esc(unit)}) *</label><input name="quantity_change" type="number" step="0.001" required value="${esc(transaction.quantity_change)}"></div>
        <div class="field span-2"><label>Staff member</label><select name="staff_member_id"><option value="">No staff selected</option>${state.staff.map(staff=>`<option value="${staff.id}" ${transaction.staff_member_id===staff.id?'selected':''}>${esc(staff.full_name)}</option>`).join('')}</select></div>
        <div class="field"><label>Reason</label><select name="reason"><option value="">No reason</option>${reasons.map(reason=>`<option value="${reason}" ${transaction.reason===reason?'selected':''}>${reason.replaceAll('_',' ')}</option>`).join('')}</select></div>
        <div class="field span-2"><label>Notes</label><textarea name="notes">${esc(transaction.notes||'')}</textarea></div>
      </div>
      <p class="muted" style="font-size:12px;margin-top:8px">The movement type and original date cannot be changed here.</p>`, 'Save changes');
    $('#modalForm').dataset.mode = 'edit-transaction';
    $('#modalForm').dataset.id = id;
  }

  async function saveEditedTransaction(form) {
    const fd = new FormData(form);
    const transaction = state.history.find(t => t.id === form.dataset.id);
    if (!transaction) throw new Error('Transaction not found. Refresh and try again.');
    const quantity = Number(fd.get('quantity_change'));
    if (!Number.isFinite(quantity) || quantity === 0) throw new Error('Enter a valid non-zero quantity change.');
    if (transaction.transaction_type === 'STOCK_IN' && quantity < 0) throw new Error('Stock-in quantity must be positive.');
    if (['STOCK_OUT','OPENED'].includes(transaction.transaction_type) && quantity > 0) throw new Error('Stock-out and opened quantities must be negative.');
    const staffId = fd.get('staff_member_id') || null;
    const staff = state.staff.find(s => s.id === staffId);
    const reason = fd.get('reason') || null;
    const notes = fd.get('notes')?.trim() || null;
    if (transaction.transaction_type === 'STOCK_OUT' && !reason) throw new Error('Select a reason for this stock-out.');
    if (transaction.transaction_type === 'STOCK_OUT' && reason === 'OTHER' && !notes) throw new Error('Please explain the Other reason in Notes.');
    const { error } = await supabaseClient.from('inventory_transactions').update({
      quantity_change: quantity,
      staff_member_id: staffId,
      staff_name_snapshot: staff?.full_name || null,
      reason,
      notes
    }).eq('id', transaction.id);
    if (error) throw error;
    await loadData();
    closeModal();
    render();
    toast('Transaction updated. Stock balance recalculated.');
  }

  async function deleteTransaction(id) {
    const transaction = state.history.find(t => t.id === id);
    if (!transaction) throw new Error('Transaction not found. Refresh and try again.');
    const item = transaction.inventory_items || {};
    const label = item.item_name || itemName(transaction.item_id);
    const confirmed = confirm(`Permanently delete this transaction?\n\nItem: ${label}\nMovement: ${transaction.transaction_type}\nQuantity: ${transaction.quantity_change}\nDate: ${date(transaction.created_at)}\n\nThe stock balance will be recalculated without this record.`);
    if (!confirmed) return;
    const { error } = await supabaseClient.from('inventory_transactions').delete().eq('id', id);
    if (error) throw error;
    await loadData();
    render();
    toast('Transaction deleted. Stock balance recalculated.');
  }

  function updateTransactionFields() {
    const form=$('#modalForm'); if(!form || form.dataset.mode!=='transaction')return;
    const type=form.elements.transaction_type.value; const itemId=form.elements.item_id.value;
    const packageField=$('#txPackage');
    const packages=state.packages.filter(p=>p.item_id===itemId);
    packageField.innerHTML='<option value="">Choose package</option>'+packages.map(p=>`<option value="${p.id}">${esc(p.package_name)} · ${num(p.base_quantity)} ${esc(state.items.find(i=>i.id===itemId)?.base_unit||'')}</option>`).join('');
    $('#packageCountField').style.display=type==='STOCK_IN'?'grid':'none';
    $('#quantityField').style.display=type==='STOCK_OUT'?'grid':'none';
    packageField.closest('.field').style.display=type==='STOCK_OUT'?'none':'grid';
    form.elements.package_count.required=type==='STOCK_IN'; form.elements.quantity.required=type==='STOCK_OUT'; packageField.required=type!=='STOCK_OUT';
  }

  async function saveItem(form) {
    const fd=new FormData(form); const payload={item_name:fd.get('item_name').trim(),category_id:fd.get('category_id'),brand_id:fd.get('brand_id')||null,station:fd.get('station'),base_unit:fd.get('base_unit'),minimum_stock:Number(fd.get('minimum_stock')||0),description:fd.get('description').trim()||null};
    if(!payload.item_name||!payload.category_id||!payload.base_unit)throw new Error('Please complete the required item fields.');
    if(payload.minimum_stock<0)throw new Error('Minimum stock cannot be negative.');
    let result;
    if(form.dataset.mode==='edit-item') result=await supabaseClient.from('inventory_items').update(payload).eq('id',form.dataset.id);
    else result=await supabaseClient.from('inventory_items').insert({...payload,is_active:true});
    if(result.error)throw result.error;
    await loadData(); closeModal(); render(); toast(form.dataset.mode==='edit-item'?'Item updated.':'Item added.');
  }

  async function saveTransaction(form) {
    const fd=new FormData(form); const type=fd.get('transaction_type'); const itemId=fd.get('item_id'); const staffId=fd.get('staff_member_id');
    if(!itemId||!staffId)throw new Error('Select an item and staff member.');
    const reason=fd.get('reason')||null; const notes=fd.get('notes')?.trim()||null;
    if(type==='STOCK_OUT'&&!reason)throw new Error('Select a reason for stock-out.');
    if(type==='STOCK_OUT'&&reason==='OTHER'&&!notes)throw new Error('Please explain the Other reason in Notes.');
    const args={p_item_id:itemId,p_transaction_type:type,p_package_id:fd.get('package_id')||null,p_package_count:type==='STOCK_IN'?Number(fd.get('package_count')):type==='OPENED'?1:null,p_quantity:type==='STOCK_OUT'?Number(fd.get('quantity')):null,p_reason:reason,p_notes:notes,p_staff_member_id:staffId};
    if(type==='STOCK_IN'&&(!args.p_package_id||!args.p_package_count||args.p_package_count<1))throw new Error('Select a package and enter a valid package count.');
    if(type==='OPENED'&&!args.p_package_id)throw new Error('Select the package that was opened.');
    if(type==='STOCK_OUT'&&(!args.p_quantity||args.p_quantity<=0))throw new Error('Enter a valid quantity to deduct.');
    const {error}=await supabaseClient.rpc('record_inventory_transaction',args); if(error)throw error;
    await loadData(); closeModal(); render(); toast('Stock movement saved successfully.');
  }

  function closeModal(){ $('#modalBackdrop')?.remove(); }

  document.addEventListener('submit',async e=>{
    if(e.target.id==='loginForm'){
      e.preventDefault(); const button=$('#loginButton');button.disabled=true;button.textContent='Signing in…';
      const {error}=await supabaseClient.auth.signInWithPassword({email:$('#email').value.trim(),password:$('#password').value});
      if(error){renderLogin('Incorrect email or password.');return;}
      if(await verifyUser()){await start();}else{renderLogin('This account does not have active management access.');}
      return;
    }
    if(e.target.id!=='modalForm')return; e.preventDefault(); const form=e.target; const button=$('button[type="submit"]',form); const mode=form.dataset.mode; button.disabled=true;button.textContent='Saving…';
    try{
      if(mode==='add-item'||mode==='edit-item')await saveItem(form);
      else if(mode==='add-package'){const fd=new FormData(form);const quantity=Number(fd.get('base_quantity'));if(quantity<=0)throw new Error('Package size must be greater than zero.');const {error}=await supabaseClient.from('item_packages').insert({item_id:fd.get('item_id'),package_name:fd.get('package_name').trim(),package_quantity:quantity,package_unit:state.items.find(i=>i.id===fd.get('item_id'))?.base_unit,base_quantity:quantity,is_active:true});if(error)throw error;await loadData();closeModal();await packageModal(fd.get('item_id'));toast('Package option added.');}
      else if(mode==='transaction')await saveTransaction(form);
      else if(mode==='edit-transaction')await saveEditedTransaction(form);
    }catch(err){console.error(err);const error=$('#modalError');if(error)error.textContent=errorMessage(err);button.disabled=false;button.textContent=mode==='transaction'?'Save transaction':mode==='add-package'?'Add package':mode==='edit-transaction'?'Save changes':'Save';}
  });

  document.addEventListener('click',async e=>{
    const pageButton=e.target.closest('[data-page]'); if(pageButton){state.page=pageButton.dataset.page;render();return;}
    const button=e.target.closest('[data-action]'); if(!button)return; const action=button.dataset.action; const id=button.dataset.id;
    try{
      if(action==='refresh'){await loadData();render();toast('Data refreshed.');}
      if(action==='add-item')itemForm();
      if(action==='edit-item')itemForm(state.items.find(i=>i.id===id));
      if(action==='packages')await packageModal(id);
      if(action==='new-transaction')await transactionModal();
      if(action==='edit-transaction')editTransactionModal(id);
      if(action==='delete-transaction')await deleteTransaction(id);
      if(action==='close-modal')closeModal();
      if(action==='archive-item'){const item=state.items.find(i=>i.id===id);if(item&&confirm(`Archive ${item.item_name}? Its transaction history will remain saved.`)){const {error}=await supabaseClient.from('inventory_items').update({is_active:false}).eq('id',id);if(error)throw error;await loadData();render();toast('Item archived.');}}
      if(action==='deactivate-package'){const itemId=$('#modalForm').elements.item_id?.value; if(confirm('Remove this package option? Existing transaction history will be preserved.')){const {error}=await supabaseClient.from('item_packages').update({is_active:false}).eq('id',id);if(error)throw error;await loadData();await packageModal(itemId);toast('Package option removed.');}}
      if(action==='signOut'){await supabaseClient.auth.signOut();state.user=null;renderLogin();}
    }catch(err){console.error(err);toast(errorMessage(err));}
  });

  document.addEventListener('change',e=>{if(e.target.id==='txItem'||e.target.name==='transaction_type')updateTransactionFields();});
  document.addEventListener('input',e=>{
    if(e.target.id==='itemSearch'||e.target.id==='categoryFilter'||e.target.id==='stationFilter'){
      const q=($('#itemSearch')?.value||'').toLowerCase().trim();const cat=$('#categoryFilter')?.value||'';const station=$('#stationFilter')?.value||'';
      const filtered=state.items.filter(i=>(!q||i.item_name.toLowerCase().includes(q)||brandName(i.brand_id).toLowerCase().includes(q))&&(!cat||i.category_id===cat)&&(!station||i.station===station));$('#inventoryTable').innerHTML=inventoryTable(filtered);
    }
  });

  async function start(){
    app.innerHTML='<div class="loading">Connecting to your inventory database…</div>';
    try{await loadData();state.page='dashboard';render();}
    catch(err){console.error(err);app.innerHTML=`<main class="login-screen"><div class="login-card"><h1>Could not load Shelf Control</h1><p>${esc(errorMessage(err))}</p><button class="btn primary" id="retryLoad">Try again</button><button class="btn" id="logoutError" style="margin-top:8px;width:100%">Sign out</button></div></main>`;$('#retryLoad')?.addEventListener('click',start);$('#logoutError')?.addEventListener('click',async()=>{await supabaseClient.auth.signOut();renderLogin();});}
  }

  async function boot(){
    if(!window.supabase||!window.supabase.createClient||typeof SUPABASE_URL==='undefined'||typeof SUPABASE_ANON_KEY==='undefined'){renderLogin('Supabase configuration is missing. Check js/config.js.');return;}
    const ok=await verifyUser(); if(ok)await start();else renderLogin();
    supabaseClient.auth.onAuthStateChange((event)=>{if(event==='SIGNED_OUT'){state.user=null;renderLogin();}});
  }
  boot();
})();