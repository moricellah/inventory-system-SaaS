/* =========================================
   SHELF CONTROL — PACKAGE MANAGEMENT
   Uses the existing item_packages table.
========================================= */

(() => {
  const state = {
    search: "",
    station: "",
    itemId: null,
    packageId: null
  };

  const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);

  function getItems() {
    const data = window.shelfControlData || {};
    const categories = data.categories || [];
    const brands = data.brands || [];
    const packages = data.packages || [];

    return (data.items || []).map(item => {
      const category = categories.find(row => row.id === item.category_id);
      const parent = category?.parent_category_id
        ? categories.find(row => row.id === category.parent_category_id)
        : category;
      const brand = brands.find(row => row.id === item.brand_id);

      return {
        ...item,
        categoryLabel: parent?.category_name || category?.category_name || "Uncategorized",
        brandLabel: brand?.brand_name || "No brand",
        packageOptions: packages.filter(row => row.item_id === item.id)
      };
    });
  }

  function renderPackageRows(items) {
    if (!items.length) {
      return `<tr><td colspan="5"><div class="pm-empty">
        <strong>No matching inventory items</strong>
        <span>Try another search or station filter.</span>
      </div></td></tr>`;
    }

    return items.map(item => {
      const options = item.packageOptions.length
        ? item.packageOptions.map(option => `
            <div class="pm-package-chip">
              <span>
                <strong>${escapeHTML(option.package_name)}</strong>
                <small>${escapeHTML(option.package_quantity)} ${escapeHTML(option.package_unit)}
                  → ${escapeHTML(option.base_quantity)} ${escapeHTML(item.base_unit)}</small>
              </span>
              <button type="button" class="pm-edit-link"
                data-pm-edit="${escapeHTML(option.id)}"
                data-pm-item="${escapeHTML(item.id)}">Edit</button>
            </div>
          `).join("")
        : `<span class="pm-no-package">No package options configured</span>`;

      return `<tr>
        <td>
          <div class="pm-item-name">${escapeHTML(item.item_name)}</div>
          <div class="pm-muted">${escapeHTML(item.brandLabel)} · ${escapeHTML(item.categoryLabel)}</div>
        </td>
        <td><span class="station-pill">${escapeHTML(item.station || "—")}</span></td>
        <td><strong>${escapeHTML(item.base_unit || "—")}</strong></td>
        <td><div class="pm-package-list">${options}</div></td>
        <td><button type="button" class="btn btn-secondary pm-add-button"
          data-pm-add="${escapeHTML(item.id)}">+ Add package</button></td>
      </tr>`;
    }).join("");
  }

  function renderPage() {
    const allItems = getItems();
    const search = state.search.trim().toLowerCase();
    const filtered = allItems.filter(item => {
      const matchesSearch = !search ||
        item.item_name.toLowerCase().includes(search) ||
        item.brandLabel.toLowerCase().includes(search);
      const matchesStation = !state.station || item.station === state.station;
      return matchesSearch && matchesStation;
    });

    const configured = allItems.reduce((sum, item) => sum + item.packageOptions.length, 0);
    const missing = allItems.filter(item => item.packageOptions.length === 0).length;

    pageContainer.innerHTML = `
      <section class="page-heading">
        <div>
          <div class="eyebrow">INVENTORY CONFIGURATION</div>
          <h1>Package management.</h1>
          <p>Define how each inventory item is purchased and converted into its base unit.</p>
        </div>
        <div class="heading-actions">
          <button class="btn btn-secondary" id="pmBackToInventory">← Back to inventory</button>
          <button class="btn btn-secondary" id="pmRefresh">↻ Refresh</button>
        </div>
      </section>

      <section class="pm-summary">
        <article class="pm-summary-card">
          <span>Inventory items</span><strong>${allItems.length}</strong>
        </article>
        <article class="pm-summary-card">
          <span>Configured package options</span><strong>${configured}</strong>
        </article>
        <article class="pm-summary-card">
          <span>Items needing setup</span><strong>${missing}</strong>
        </article>
      </section>

      <section class="panel pm-panel">
        <div class="panel-header">
          <div>
            <h2 class="panel-title">Package conversions</h2>
            <p class="panel-subtitle">One package option describes how one purchased package translates into the item's base unit.</p>
          </div>
        </div>

        <div class="pm-filters">
          <input id="pmSearch" type="search" placeholder="Search item or brand..."
            value="${escapeHTML(state.search)}" aria-label="Search items">
          <select id="pmStation" aria-label="Filter by station">
            <option value="">All stations</option>
            <option value="KITCHEN" ${state.station === "KITCHEN" ? "selected" : ""}>Kitchen</option>
            <option value="BAR" ${state.station === "BAR" ? "selected" : ""}>Bar</option>
            <option value="NON-FOOD SUPPLIES" ${state.station === "NON-FOOD SUPPLIES" ? "selected" : ""}>Non-food supplies</option>
          </select>
        </div>

        <div class="table-wrap">
          <table class="data-table pm-table">
            <thead><tr>
              <th>Inventory item</th><th>Station</th><th>Base unit</th>
              <th>Package options / conversion</th><th>Action</th>
            </tr></thead>
            <tbody>${renderPackageRows(filtered)}</tbody>
          </table>
        </div>
        <div class="inventory-table-footer">Showing ${filtered.length} of ${allItems.length} items</div>
      </section>

      <div class="pm-guidance">
        <strong>Conversion reminder</strong>
        <p>Enter the quantity contained in one package and the equivalent amount in the item's base unit.
        Example: a 1 kg bag of flour = 1 kg; a sleeve containing 50 cups = 50 pcs.
        Do not add a package size unless you have confirmed it.</p>
      </div>
    `;

    breadcrumbCurrent.textContent = "Package Management";
    document.querySelectorAll(".nav-link").forEach(link => {
      link.classList.toggle("active", link.dataset.page === "inventory");
    });
  }

  function openModal(itemId, packageId = null) {
    const item = getItems().find(row => row.id === itemId);
    if (!item) {
      showToast("Could not find that inventory item.");
      return;
    }

    const option = packageId
      ? item.packageOptions.find(row => row.id === packageId)
      : null;

    if (packageId && !option) {
      showToast("Could not find that package option.");
      return;
    }

    state.itemId = itemId;
    state.packageId = packageId;

    const backdrop = document.createElement("div");
    backdrop.className = "sc-modal-backdrop";
    backdrop.id = "pmModal";
    backdrop.innerHTML = `
      <section class="sc-modal pm-modal">
        <div class="sc-modal-header">
          <div>
            <div class="eyebrow">PACKAGE CONFIGURATION</div>
            <h2>${option ? "Edit package option" : "Add package option"}</h2>
            <p>${escapeHTML(item.item_name)} · Base unit: <strong>${escapeHTML(item.base_unit)}</strong></p>
          </div>
          <button type="button" class="sc-modal-close" data-pm-close aria-label="Close">&times;</button>
        </div>

        <form id="pmForm">
          <div class="sc-form-grid">
            <div class="sc-form-field sc-form-full">
              <label for="pmName">Package name *</label>
              <input id="pmName" required maxlength="100"
                placeholder="e.g. 1 kg bag, 1 L carton, sleeve of 50"
                value="${escapeHTML(option?.package_name || "")}">
            </div>
            <div class="sc-form-field">
              <label for="pmQuantity">Package quantity *</label>
              <input id="pmQuantity" type="number" min="0.001" step="0.001" required
                placeholder="e.g. 1"
                value="${escapeHTML(option?.package_quantity ?? "")}">
            </div>
            <div class="sc-form-field">
              <label for="pmUnit">Package unit *</label>
              <input id="pmUnit" required maxlength="30"
                placeholder="e.g. kg, L, pcs, bottle"
                value="${escapeHTML(option?.package_unit || "")}">
            </div>
            <div class="sc-form-field sc-form-full">
              <label for="pmBaseQuantity">Equivalent in base unit (${escapeHTML(item.base_unit)}) *</label>
              <input id="pmBaseQuantity" type="number" min="0.001" step="0.001" required
                placeholder="e.g. 1"
                value="${escapeHTML(option?.base_quantity ?? "")}">
              <small class="pm-field-help">This is the amount Shelf Control adds to stock for one package.</small>
            </div>
          </div>

          <div id="pmError" class="sc-form-error" role="alert"></div>
          <div class="sc-modal-actions">
            ${option ? `<button type="button" class="btn btn-secondary pm-deactivate" id="pmDeactivate">Deactivate option</button>` : ""}
            <button type="button" class="btn btn-secondary" data-pm-close>Cancel</button>
            <button type="submit" class="btn btn-primary" id="pmSave">Save package</button>
          </div>
        </form>
      </section>
    `;
    document.body.appendChild(backdrop);
  }

  function closeModal() {
    document.getElementById("pmModal")?.remove();
    state.itemId = null;
    state.packageId = null;
  }

  async function refreshData() {
    await loadInventoryData();
    renderPage();
  }

  async function savePackage(event) {
    event.preventDefault();

    const saveButton = document.getElementById("pmSave");
    const errorBox = document.getElementById("pmError");
    const packageName = document.getElementById("pmName").value.trim();
    const packageQuantity = Number(document.getElementById("pmQuantity").value);
    const packageUnit = document.getElementById("pmUnit").value.trim();
    const baseQuantity = Number(document.getElementById("pmBaseQuantity").value);

    errorBox.textContent = "";

    if (!packageName || !packageUnit ||
        !Number.isFinite(packageQuantity) || packageQuantity <= 0 ||
        !Number.isFinite(baseQuantity) || baseQuantity <= 0) {
      errorBox.textContent = "Complete all fields with quantities greater than zero.";
      return;
    }

    saveButton.disabled = true;
    saveButton.textContent = "Saving...";

    const record = {
      item_id: state.itemId,
      package_name: packageName,
      package_quantity: packageQuantity,
      package_unit: packageUnit,
      base_quantity: baseQuantity,
      is_active: true
    };

    const isEditing = Boolean(state.packageId);

    try {
      let result;
      if (state.packageId) {
        result = await supabaseClient
          .from("item_packages")
          .update({
            package_name: record.package_name,
            package_quantity: record.package_quantity,
            package_unit: record.package_unit,
            base_quantity: record.base_quantity
          })
          .eq("id", state.packageId);
      } else {
        result = await supabaseClient.from("item_packages").insert(record);
      }

      if (result.error) throw result.error;

      closeModal();
      await refreshData();
      showToast(isEditing ? "Package option updated." : "Package option added.");
    } catch (error) {
      console.error("Save package option error:", error);
      errorBox.textContent = error.message || "Could not save this package option.";
      saveButton.disabled = false;
      saveButton.textContent = "Save package";
    }
  }

  async function deactivatePackage() {
    if (!state.packageId) return;
    if (!confirm("Deactivate this package option? Existing transaction history will be preserved.")) return;

    const button = document.getElementById("pmDeactivate");
    button.disabled = true;
    button.textContent = "Deactivating...";

    try {
      const { error } = await supabaseClient
        .from("item_packages")
        .update({ is_active: false })
        .eq("id", state.packageId);

      if (error) throw error;

      closeModal();
      await refreshData();
      showToast("Package option deactivated.");
    } catch (error) {
      console.error("Deactivate package option error:", error);
      document.getElementById("pmError").textContent =
        error.message || "Could not deactivate this package option.";
      button.disabled = false;
      button.textContent = "Deactivate option";
    }
  }

  document.addEventListener("click", async event => {
    if (event.target.closest("#openPackageManagement")) {
      state.search = "";
      state.station = "";
      renderPage();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (event.target.closest("#pmBackToInventory")) {
      navigateTo("inventory");
      return;
    }

    if (event.target.closest("#pmRefresh")) {
      const button = event.target.closest("#pmRefresh");
      button.disabled = true;
      button.textContent = "Refreshing...";
      try {
        await refreshData();
        showToast("Package data refreshed.");
      } catch (error) {
        showToast(error.message || "Could not refresh package data.");
      }
      return;
    }

    const addButton = event.target.closest("[data-pm-add]");
    if (addButton) {
      openModal(addButton.dataset.pmAdd);
      return;
    }

    const editButton = event.target.closest("[data-pm-edit]");
    if (editButton) {
      openModal(editButton.dataset.pmItem, editButton.dataset.pmEdit);
      return;
    }

    if (event.target.closest("[data-pm-close]") || event.target.id === "pmModal") {
      closeModal();
      return;
    }

    if (event.target.closest("#pmDeactivate")) {
      await deactivatePackage();
    }
  });

  document.addEventListener("submit", event => {
    if (event.target.id === "pmForm") savePackage(event);
  });

  document.addEventListener("input", event => {
    if (event.target.id !== "pmSearch") return;
    state.search = event.target.value;
    const cursor = event.target.selectionStart;
    renderPage();
    const input = document.getElementById("pmSearch");
    input.focus();
    input.setSelectionRange(cursor, cursor);
  });

  document.addEventListener("change", event => {
    if (event.target.id !== "pmStation") return;
    state.station = event.target.value;
    renderPage();
  });
})();