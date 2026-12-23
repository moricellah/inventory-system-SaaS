
/* =========================================
   SHELF CONTROL — APP FOUNDATION
========================================= */

const iconPaths = {
  dashboard: `
    <rect x="3" y="3" width="7" height="7" rx="1"/>
    <rect x="14" y="3" width="7" height="7" rx="1"/>
    <rect x="14" y="14" width="7" height="7" rx="1"/>
    <rect x="3" y="14" width="7" height="7" rx="1"/>
  `,
  inventory: `
    <path d="m12 3 9 5-9 5-9-5 9-5Z"/>
    <path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>
  `,
  transactions: `
    <path d="M7 7h14M7 7l4-4M7 7l4 4"/>
    <path d="M17 17H3m14 0-4-4m4 4-4 4"/>
  `,
  requests: `
    <path d="M4 4h16v16H4z"/>
    <path d="M8 9h8M8 13h8M8 17h4"/>
  `,
  counts: `
    <path d="M9 5H5v4M5 5l5 5"/>
    <path d="M15 19h4v-4m0 4-5-5"/>
    <path d="M5 15v4h4M19 9V5h-4"/>
  `,
  reports: `
    <path d="M4 19V5M4 19h17"/>
    <path d="m7 15 4-4 3 2 6-7"/>
  `,
  staff: `
    <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
    <circle cx="10" cy="7" r="4"/>
    <path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
  `,
  settings: `
    <circle cx="12" cy="12" r="3"/>
    <path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.6a8 8 0 0 1-1.7 1l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.7-1l-1.7.6-1.4-2.4 1.4-1.1a8 8 0 0 1 0-2l-1.4-1.1 1.4-2.4 1.7.6a8 8 0 0 1 1.7-1l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.7 1l1.7-.6 1.4 2.4-1.4 1.1a8 8 0 0 1 0 2Z"/>
  `,
  bell: `
    <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/>
    <path d="M10 21h4"/>
  `,
  plus: `
    <path d="M12 5v14M5 12h14"/>
  `,
  download: `
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
    <path d="m7 10 5 5 5-5M12 15V3"/>
  `,
  arrowUp: `
    <path d="M12 19V5M5 12l7-7 7 7"/>
  `,
  arrowDown: `
    <path d="M12 5v14M5 12l7 7 7-7"/>
  `,
  clipboard: `
    <rect x="5" y="4" width="14" height="17" rx="2"/>
    <path d="M9 4V2h6v2M9 11h6M9 15h6"/>
  `,
  clock: `
    <circle cx="12" cy="12" r="9"/>
    <path d="M12 7v5l3 2"/>
  `,
  package: `
    <path d="m12 3 9 5-9 5-9-5 9-5Z"/>
    <path d="M3 8v9l9 5 9-5V8M12 13v9"/>
  `
};

function icon(name) {
  return `
    <svg viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.7"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true">
      ${iconPaths[name] || ""}
    </svg>
  `;
}

document.querySelectorAll("[data-icon]").forEach(element => {
  element.innerHTML = icon(element.dataset.icon);
});

/* =========================================
   DASHBOARD DEMO DATA
========================================= */

const dashboardData = {
  stats: [
    {
      label: "Total Inventory Items",
      value: "148",
      description: "Active inventory records",
      icon: "inventory",
      color: "green"
    },
    {
      label: "Low Stock Items",
      value: "12",
      description: "Items at or below minimum",
      icon: "reports",
      color: "yellow"
    },
    {
      label: "Pending Requests",
      value: "3",
      description: "Awaiting management review",
      icon: "requests",
      color: "blue"
    },
    {
      label: "Stock Count Progress",
      value: "68%",
      description: "Current weekly count session",
      icon: "counts",
      color: "red"
    }
  ],

  lowStock: [
    {
      name: "Alaska Condensada",
      category: "Ingredients & Raw Materials",
      station: "BAR",
      stock: "2 pcs",
      minimum: "5 pcs",
      status: "Critical",
      statusClass: "critical"
    },
    {
      name: "Magnolia Cream Cheese",
      category: "Ingredients & Raw Materials",
      station: "KITCHEN",
      stock: "3 pcs",
      minimum: "5 pcs",
      status: "Low",
      statusClass: "warning"
    },
    {
      name: "Pizza Box 12x12",
      category: "Packaging & Consumables",
      station: "NON-FOOD",
      stock: "8 pcs",
      minimum: "10 pcs",
      status: "Low",
      statusClass: "warning"
    },
    {
      name: "Mlekovita Milk UHT",
      category: "Ingredients & Raw Materials",
      station: "BAR",
      stock: "1 pcs",
      minimum: "6 pcs",
      status: "Critical",
      statusClass: "critical"
    }
  ],

  activity: [
    {
      type: "stock-in",
      icon: "arrowUp",
      message: "<strong>Maria</strong> recorded a stock-in for <strong>Oatlife Barista Oatmilk</strong>.",
      time: "Today, 10:42 AM"
    },
    {
      type: "stock-out",
      icon: "arrowDown",
      message: "<strong>John</strong> marked <strong>Magnolia Cream Cheese</strong> as opened.",
      time: "Today, 9:18 AM"
    },
    {
      type: "request",
      icon: "clipboard",
      message: "<strong>Maria</strong> submitted a purchase request for <strong>Alaska Condensada</strong>.",
      time: "Today, 8:56 AM"
    },
    {
      type: "stock-in",
      icon: "arrowUp",
      message: "<strong>John</strong> recorded a stock-in for <strong>Pizza Boxes</strong>.",
      time: "Yesterday, 4:30 PM"
    }
  ]
};

/* =========================================
   PAGE CONFIGURATION
========================================= */

const pages = {
  dashboard: {
    title: "Dashboard",
    eyebrow: "OVERVIEW",
    heading: "Good evening.",
    description: "Here's what's happening with your inventory today.",
    icon: "dashboard",
    placeholder: false
  },

  inventory: {
    title: "Inventory",
    eyebrow: "INVENTORY MANAGEMENT",
    heading: "Your inventory.",
    description: "View and manage all your stock records.",
    icon: "inventory",
    placeholder: false
  },

  transactions: {
    title: "Stock Transactions",
    eyebrow: "STOCK MOVEMENT",
    heading: "Stock transactions.",
    description: "Monitor stock-ins, stock-outs, and inventory adjustments.",
    icon: "transactions",
    placeholder: true,
    message: "Your stock transaction history will appear here once the transaction system is built."
  },

  requests: {
    title: "Purchase Requests",
    eyebrow: "PROCUREMENT",
    heading: "Purchase requests.",
    description: "Review and manage requests submitted by staff.",
    icon: "requests",
    placeholder: true,
    message: "Staff purchase requests and their approval workflow will appear here."
  },

  counts: {
    title: "Weekly Stock Counts",
    eyebrow: "INVENTORY VERIFICATION",
    heading: "Weekly stock counts.",
    description: "Review physical counts and manage reconciliation.",
    icon: "counts",
    placeholder: true,
    message: "Weekly count sessions, submissions, and management reviews will appear here."
  },

  reports: {
    title: "Reports",
    eyebrow: "ANALYTICS",
    heading: "Inventory reports.",
    description: "Understand your stock movement and inventory health.",
    icon: "reports",
    placeholder: true,
    message: "Inventory reports and historical summaries will appear here."
  },

  staff: {
    title: "Staff",
    eyebrow: "TEAM MANAGEMENT",
    heading: "Your team.",
    description: "Manage the employee directory and staff access.",
    icon: "staff",
    placeholder: true,
    message: "Your staff directory and employee management tools will appear here."
  },

  settings: {
    title: "Settings",
    eyebrow: "CONFIGURATION",
    heading: "System settings.",
    description: "Configure categories, brands, units, and app preferences.",
    icon: "settings",
    placeholder: true,
    message: "Your management settings and inventory configuration will appear here."
  }
};

/* =========================================
   ELEMENT REFERENCES
========================================= */

const pageContainer = document.getElementById("pageContainer");
const breadcrumbCurrent = document.getElementById("breadcrumbCurrent");
const sidebar = document.getElementById("sidebar");
const sidebarBackdrop = document.getElementById("sidebarBackdrop");
const toast = document.getElementById("toast");

let toastTimeout;

/* =========================================
   DATE
========================================= */

function updateDate() {
  const dateElement = document.getElementById("currentDate");

  if (!dateElement) return;

  dateElement.textContent = new Intl.DateTimeFormat("en-PH", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric"
  }).format(new Date());
}

updateDate();

/* =========================================
   DASHBOARD RENDERING
========================================= */

function renderStats() {
  return dashboardData.stats.map(stat => `
    <article class="stat-card">
      <div class="stat-top">
        <span class="stat-label">${stat.label}</span>
        <span class="stat-icon ${stat.color}">
          ${icon(stat.icon)}
        </span>
      </div>
      <div class="stat-value">${stat.value}</div>
      <div class="stat-description">${stat.description}</div>
    </article>
  `).join("");
}

function renderLowStock() {
  return dashboardData.lowStock.map(item => `
    <tr>
      <td>
        <div class="item-name">${item.name}</div>
        <div class="item-category">${item.category}</div>
      </td>
      <td>${item.station}</td>
      <td>
        <span class="stock-number ${
          item.statusClass === "critical"
            ? "stock-critical"
            : "stock-warning"
        }">${item.stock}</span>
      </td>
      <td>${item.minimum}</td>
      <td>
        <span class="status-pill ${item.statusClass}">
          ${item.status}
        </span>
      </td>
    </tr>
  `).join("");
}

function renderActivity() {
  return dashboardData.activity.map(activity => `
    <div class="activity-item">
      <div class="activity-icon ${activity.type}">
        ${icon(activity.icon)}
      </div>
      <div class="activity-copy">
        <p>${activity.message}</p>
        <span class="activity-time">${activity.time}</span>
      </div>
    </div>
  `).join("");
}

function renderDashboard() {
  const greeting = getGreeting();

  return `
    <section class="page-heading">
      <div>
        <div class="eyebrow">MANAGEMENT OVERVIEW</div>
        <h1>${greeting}</h1>
        <p>Here's what's happening with your inventory today.</p>
      </div>

      <div class="heading-actions">
        <button class="btn btn-secondary" data-action="export">
          ${icon("download")}
          Export
        </button>

        <button class="btn btn-primary" data-action="stock-in">
          ${icon("plus")}
          Record Stock In
        </button>
      </div>
    </section>

    <section class="stats-grid">
      ${renderStats()}
    </section>

    <section class="content-grid">

      <article class="panel">
        <div class="panel-header">
          <div>
            <h2 class="panel-title">Low stock items</h2>
            <p class="panel-subtitle">Items that need replenishment</p>
          </div>

          <button class="text-link" data-page-link="inventory">
            View inventory →
          </button>
        </div>

        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Item</th>
                <th>Station</th>
                <th>Current stock</th>
                <th>Minimum</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              ${renderLowStock()}
            </tbody>
          </table>
        </div>
      </article>

      <article class="panel">
        <div class="panel-header">
          <div>
            <h2 class="panel-title">Recent activity</h2>
            <p class="panel-subtitle">Latest inventory movements</p>
          </div>

          <button class="text-link" data-page-link="transactions">
            View all →
          </button>
        </div>

        <div class="activity-list">
          ${renderActivity()}
        </div>
      </article>

    </section>

    <section class="panel">
      <div class="panel-header">
        <div>
          <h2 class="panel-title">Quick actions</h2>
          <p class="panel-subtitle">Frequently used inventory operations</p>
        </div>
      </div>

      <div class="quick-actions">
        <button class="quick-action" data-action="stock-in">
          ${icon("arrowUp")}
          <span>Record Stock In</span>
        </button>

        <button class="quick-action" data-action="stock-out">
          ${icon("arrowDown")}
          <span>Record Stock Out</span>
        </button>

        <button class="quick-action" data-action="opened">
          ${icon("package")}
          <span>Mark as Opened</span>
        </button>

        <button class="quick-action" data-action="count">
          ${icon("clipboard")}
          <span>Weekly Stock Count</span>
        </button>
      </div>
    </section>

    <div class="demo-note">
      Demo mode: these numbers and activities are sample data, not live inventory records.
    </div>
  `;
}

function getGreeting() {
  const hour = new Date().getHours();

  if (hour < 12) return "Good morning.";
  if (hour < 18) return "Good afternoon.";

  return "Good evening.";
}

/* =========================================
   PLACEHOLDER PAGE RENDERING
========================================= */

function renderPlaceholder(page) {
  return `
    <section class="page-heading">
      <div>
        <div class="eyebrow">${page.eyebrow}</div>
        <h1>${page.heading}</h1>
        <p>${page.description}</p>
      </div>
    </section>

    <section class="placeholder-panel">
      <div class="placeholder-icon">
        ${icon(page.icon)}
      </div>

      <h2>${page.title} is coming next</h2>
      <p>${page.message}</p>

      <div class="demo-note">
        This section is part of our development roadmap.
      </div>
    </section>
  `;
}

/* =========================================
   GENERAL HELPERS
========================================= */

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

function getInventoryDetails() {
  const data = window.shelfControlData || {
    categories: [],
    brands: [],
    items: [],
    packages: []
  };

  return data.items.map(item => {
    const category = data.categories.find(
      entry => entry.id === item.category_id
    );

    const parentCategory = category?.parent_category_id
      ? data.categories.find(
          entry => entry.id === category.parent_category_id
        )
      : null;

    const brand = data.brands.find(
      entry => entry.id === item.brand_id
    );

    const packages = data.packages.filter(
      entry => entry.item_id === item.id
    );

    return {
      ...item,

      categoryName: parentCategory
        ? parentCategory.category_name
        : category?.category_name || "Uncategorized",

      subcategoryName: parentCategory
        ? category.category_name
        : "",

      brandName: brand?.brand_name || "—",

      packageOptions: packages
    };
  });
}

function formatPackageOption(packageOption) {
  const quantity = packageOption.package_quantity;
  const unit = packageOption.package_unit || "";
  const packageName = packageOption.package_name || "Package";

  return `${packageName} (${quantity} ${unit})`;
}

/* =========================================
   LIVE INVENTORY PAGE
========================================= */

function renderInventoryRows(items) {
  if (items.length === 0) {
    return `
      <tr>
        <td colspan="7">
          <div class="inventory-empty">
            <div class="inventory-empty-icon">
              ${icon("package")}
            </div>

            <h3>No inventory records found</h3>

            <p>
              Try changing your filters or search for another item.
            </p>
          </div>
        </td>
      </tr>
    `;
  }

  return items.map(item => {
    const packageText = item.packageOptions.length
      ? item.packageOptions
          .map(formatPackageOption)
          .map(escapeHTML)
          .join(", ")
      : "No package options";

    const station = item.station || "—";

    return `
      <tr>
        <td>
          <div class="inventory-item-name">
            ${escapeHTML(item.item_name)}
          </div>

          <div class="inventory-item-subtitle">
            ${escapeHTML(item.brandName)}
          </div>
        </td>

        <td>
          <span class="inventory-category">
            ${escapeHTML(item.categoryName)}
          </span>

          ${
            item.subcategoryName
              ? `<div class="inventory-item-subtitle">${escapeHTML(item.subcategoryName)}</div>`
              : ""
          }
        </td>

        <td>
          <span class="station-pill">
            ${escapeHTML(station)}
          </span>
        </td>

        <td>
          ${escapeHTML(item.base_unit || "—")}
        </td>

        <td class="package-cell">
          ${packageText}
        </td>

        <td>
          <span class="inventory-minimum">
            ${escapeHTML(item.minimum_stock ?? "—")}
            ${escapeHTML(item.base_unit || "")}
          </span>
        </td>

        <td>
          <div class="sc-row-actions">

            <button
              type="button"
              class="sc-table-action"
              data-edit-item="${escapeHTML(item.id)}">
              Edit
            </button>

            <button
              type="button"
              class="sc-table-action sc-table-action-danger"
              data-archive-item="${escapeHTML(item.id)}">
              Archive
            </button>

          </div>
        </td>
      </tr>
    `;
  }).join("");
}

function renderInventoryPage() {
  const items = getInventoryDetails();

  const categories =
    window.shelfControlData?.categories || [];

  const packages =
    window.shelfControlData?.packages || [];

  const parentCategories = categories.filter(
    category => !category.parent_category_id
  );

  const activeItemIds = new Set(items.map(item => item.id));

  const activePackageCount = packages.filter(
    option => activeItemIds.has(option.item_id)
  ).length;

  return `
    <section class="page-heading">

      <div>
        <div class="eyebrow">INVENTORY MANAGEMENT</div>
        <h1>Your inventory.</h1>
        <p>View and monitor your inventory catalog.</p>
      </div>

      <div class="heading-actions">

        <button class="btn btn-secondary" id="refreshInventory">
          ↻ Refresh
        </button>

        <button class="btn btn-primary" id="openAddItem">
          ${icon("plus")}
          New Item
        </button>

      </div>
    </section>

    <section class="inventory-overview">

      <div class="inventory-overview-card">
        <span class="inventory-overview-label">Active items</span>
        <strong>${items.length}</strong>
        <span class="inventory-overview-description">
          Inventory records
        </span>
      </div>

      <div class="inventory-overview-card">
        <span class="inventory-overview-label">Categories</span>
        <strong>${parentCategories.length}</strong>
        <span class="inventory-overview-description">
          Main categories
        </span>
      </div>

      <div class="inventory-overview-card">
        <span class="inventory-overview-label">Package options</span>
        <strong>${activePackageCount}</strong>
        <span class="inventory-overview-description">
          Configured package sizes
        </span>
      </div>

    </section>

    <section class="panel inventory-panel">

      <div class="panel-header inventory-panel-header">
        <div>
          <h2 class="panel-title">Inventory catalog</h2>
          <p class="panel-subtitle">
            ${items.length} active inventory records
          </p>
        </div>
      </div>

      <div class="inventory-filters">

        <div class="inventory-search">
          <input
            type="search"
            id="inventorySearch"
            placeholder="Search item or brand..."
            aria-label="Search inventory"
          />
        </div>

        <select
          id="inventoryCategoryFilter"
          aria-label="Filter by category">

          <option value="">All categories</option>

          ${parentCategories.map(category => `
            <option value="${escapeHTML(category.id)}">
              ${escapeHTML(category.category_name)}
            </option>
          `).join("")}

        </select>

        <select
          id="inventoryStationFilter"
          aria-label="Filter by station">

          <option value="">All stations</option>
          <option value="BAR">BAR</option>
          <option value="KITCHEN">KITCHEN</option>
          <option value="NON-FOOD SUPPLIES">NON-FOOD SUPPLIES</option>

        </select>

      </div>

      <div class="table-wrap">

        <table class="data-table inventory-table">

          <thead>
            <tr>
              <th>Item / Brand</th>
              <th>Category</th>
              <th>Station</th>
              <th>Base unit</th>
              <th>Package options</th>
              <th>Minimum stock</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody id="inventoryTableBody">
            ${renderInventoryRows(items)}
          </tbody>

        </table>

      </div>

      <div class="inventory-table-footer">
        <span id="inventoryResultCount">
          Showing ${items.length} records
        </span>
      </div>

    </section>
  `;
}

/* =========================================
   ADD INVENTORY ITEM MODAL
========================================= */

function renderAddItemModal() {
  const categories = window.shelfControlData?.categories || [];
  const brands = window.shelfControlData?.brands || [];

  const mainCategories = categories.filter(
    category => !category.parent_category_id
  );

  return `
    <div class="sc-modal-backdrop" id="addItemModal">

      <section class="sc-modal">

        <div class="sc-modal-header">
          <div>
            <div class="eyebrow">INVENTORY MANAGEMENT</div>
            <h2>Add inventory item</h2>
            <p>Create a new item in your inventory catalog.</p>
          </div>

          <button
            type="button"
            class="sc-modal-close"
            id="closeAddItem"
            aria-label="Close">
            &times;
          </button>
        </div>

        <form id="addItemForm">

          <div class="sc-form-grid">

            <div class="sc-form-field sc-form-full">
              <label for="newItemName">Item name *</label>

              <input
                id="newItemName"
                name="item_name"
                type="text"
                placeholder="e.g. Alaska Condensada"
                required
              />
            </div>

            <div class="sc-form-field">
              <label for="newItemBrand">Brand</label>

              <select id="newItemBrand" name="brand_id">
                <option value="">No brand / Not specified</option>

                ${brands.map(brand => `
                  <option value="${escapeHTML(brand.id)}">
                    ${escapeHTML(brand.brand_name)}
                  </option>
                `).join("")}

                <option value="__other__">+ Add new brand</option>
              </select>
            </div>

            <div class="sc-form-field" id="newBrandField" hidden>
              <label for="newBrandName">New brand name *</label>

              <input
                id="newBrandName"
                type="text"
                placeholder="Enter brand name"
              />
            </div>

            <div class="sc-form-field">
              <label for="newItemCategory">Main category *</label>

              <select id="newItemCategory" required>
                <option value="">Select category</option>

                ${mainCategories.map(category => `
                  <option value="${escapeHTML(category.id)}">
                    ${escapeHTML(category.category_name)}
                  </option>
                `).join("")}
              </select>
            </div>

            <div class="sc-form-field">
              <label for="newItemSubcategory">Subcategory</label>

              <select id="newItemSubcategory" disabled>
                <option value="">No subcategory</option>
              </select>
            </div>

            <div class="sc-form-field">
              <label for="newItemStation">Station *</label>

              <select id="newItemStation" required>
                <option value="">Select station</option>
                <option value="BAR">BAR</option>
                <option value="KITCHEN">KITCHEN</option>
                <option value="NON-FOOD SUPPLIES">
                  NON-FOOD SUPPLIES
                </option>
              </select>
            </div>

            <div class="sc-form-field">
              <label for="newItemUnit">Base unit *</label>

              <select id="newItemUnit" required>
                <option value="">Select unit</option>
                <option value="pcs">Pieces (pcs)</option>
                <option value="g">Grams (g)</option>
                <option value="kg">Kilograms (kg)</option>
                <option value="ml">Milliliters (ml)</option>
                <option value="L">Liters (L)</option>
              </select>
            </div>

            <div class="sc-form-field">
              <label for="newItemMinimum">Minimum stock</label>

              <input
                id="newItemMinimum"
                type="number"
                min="0"
                step="0.001"
                value="0"
              />

              <small>Measured in the selected base unit.</small>
            </div>

            <div class="sc-form-field sc-form-full">
              <label for="newItemDescription">Description</label>

              <textarea
                id="newItemDescription"
                rows="3"
                placeholder="Optional notes about this item...">
              </textarea>
            </div>

          </div>

          <div class="sc-package-section">

            <div class="sc-package-heading">
              <div>
                <h3>Package options</h3>
                <p>
                  Define how this item is purchased or stocked.
                </p>
              </div>

              <button
                type="button"
                class="btn btn-secondary"
                id="addPackageRow">
                + Add package
              </button>
            </div>

            <div id="newPackageRows">

              <div class="sc-package-row">

                <div class="sc-form-field">
                  <label>Package name</label>
                  <input
                    class="package-name"
                    placeholder="e.g. 1L bottle"
                  />
                </div>

                <div class="sc-form-field">
                  <label>Package quantity</label>
                  <input
                    class="package-quantity"
                    type="number"
                    min="0.001"
                    step="0.001"
                    placeholder="e.g. 1"
                  />
                </div>

                <div class="sc-form-field">
                  <label>Package unit</label>
                  <input
                    class="package-unit"
                    placeholder="e.g. bottle"
                  />
                </div>

                <div class="sc-form-field">
                  <label>Base quantity</label>
                  <input
                    class="package-base-quantity"
                    type="number"
                    min="0.001"
                    step="0.001"
                    placeholder="e.g. 1000"
                  />
                </div>

                <button
                  type="button"
                  class="sc-remove-package"
                  disabled
                  aria-label="Remove package">
                  &times;
                </button>

              </div>

            </div>

            <p class="sc-form-help">
              Base quantity is the amount represented by one package,
              converted into your selected base unit.
              For example: a 1L bottle = 1000 ml.
            </p>

          </div>

          <div
            id="addItemError"
            class="sc-form-error"
            role="alert">
          </div>

          <div class="sc-modal-actions">

            <button
              type="button"
              class="btn btn-secondary"
              id="cancelAddItem">
              Cancel
            </button>

            <button
              type="submit"
              class="btn btn-primary"
              id="saveNewItem">
              Save Item
            </button>

          </div>

        </form>

      </section>
    </div>
  `;
}

function openAddItemModal() {
  if (document.getElementById("addItemModal")) return;

  document.body.insertAdjacentHTML(
    "beforeend",
    renderAddItemModal()
  );
}

function closeAddItemModal() {
  document.getElementById("addItemModal")?.remove();
}

function updateSubcategoryOptions() {
  const parentId =
    document.getElementById("newItemCategory").value;

  const subcategorySelect =
    document.getElementById("newItemSubcategory");

  const subcategories =
    (window.shelfControlData?.categories || []).filter(
      category => category.parent_category_id === parentId
    );

  subcategorySelect.innerHTML = `
    <option value="">No subcategory</option>

    ${subcategories.map(category => `
      <option value="${escapeHTML(category.id)}">
        ${escapeHTML(category.category_name)}
      </option>
    `).join("")}
  `;

  subcategorySelect.disabled =
    !parentId || subcategories.length === 0;
}

function addPackageRow() {
  const container = document.getElementById("newPackageRows");

  const row = document.createElement("div");
  row.className = "sc-package-row";

  row.innerHTML = `
    <div class="sc-form-field">
      <label>Package name</label>
      <input class="package-name" placeholder="e.g. 500g pack" />
    </div>

    <div class="sc-form-field">
      <label>Package quantity</label>
      <input
        class="package-quantity"
        type="number"
        min="0.001"
        step="0.001"
      />
    </div>

    <div class="sc-form-field">
      <label>Package unit</label>
      <input class="package-unit" placeholder="e.g. pack" />
    </div>

    <div class="sc-form-field">
      <label>Base quantity</label>
      <input
        class="package-base-quantity"
        type="number"
        min="0.001"
        step="0.001"
      />
    </div>

    <button
      type="button"
      class="sc-remove-package"
      aria-label="Remove package">
      &times;
    </button>
  `;

  container.appendChild(row);

  updatePackageRemoveButtons();
}

function updatePackageRemoveButtons() {
  const rows = document.querySelectorAll(
    "#newPackageRows .sc-package-row"
  );

  rows.forEach(row => {
    row.querySelector(".sc-remove-package").disabled =
      rows.length === 1;
  });
}

function getPackageFormData() {
  const rows = [
    ...document.querySelectorAll(
      "#newPackageRows .sc-package-row"
    )
  ];

  const packages = [];

  for (const row of rows) {
    const name =
      row.querySelector(".package-name").value.trim();

    const quantity =
      row.querySelector(".package-quantity").value;

    const unit =
      row.querySelector(".package-unit").value.trim();

    const baseQuantity =
      row.querySelector(".package-base-quantity").value;

    const values = [name, quantity, unit, baseQuantity];

    const hasAnyValue = values.some(value => value !== "");

    if (!hasAnyValue) continue;

    if (values.some(value => value === "")) {
      throw new Error(
        "Please complete all fields for each package option, or remove the empty row."
      );
    }

    if (
      Number(quantity) <= 0 ||
      Number(baseQuantity) <= 0 ||
      !Number.isFinite(Number(quantity)) ||
      !Number.isFinite(Number(baseQuantity))
    ) {
      throw new Error(
        "Package quantities must be greater than zero."
      );
    }

    packages.push({
      package_name: name,
      package_quantity: Number(quantity),
      package_unit: unit,
      base_quantity: Number(baseQuantity)
    });
  }

  return packages;
}

async function saveInventoryItem(event) {
  event.preventDefault();

  const saveButton = document.getElementById("saveNewItem");
  const errorBox = document.getElementById("addItemError");

  saveButton.disabled = true;
  saveButton.textContent = "Saving...";
  errorBox.textContent = "";

  try {
    const itemName =
      document.getElementById("newItemName").value.trim();

    const brandChoice =
      document.getElementById("newItemBrand").value;

    const newBrandName =
      document.getElementById("newBrandName").value.trim();

    const categoryId =
      document.getElementById("newItemSubcategory").value ||
      document.getElementById("newItemCategory").value;

    const station =
      document.getElementById("newItemStation").value;

    const baseUnit =
      document.getElementById("newItemUnit").value;

    const minimumStock = Number(
      document.getElementById("newItemMinimum").value || 0
    );

    const description =
      document.getElementById("newItemDescription").value.trim();

    if (!itemName || !categoryId || !station || !baseUnit) {
      throw new Error("Please complete all required fields.");
    }

    if (!Number.isFinite(minimumStock) || minimumStock < 0) {
      throw new Error("Minimum stock cannot be negative.");
    }

    const packageOptions = getPackageFormData();

    let brandId = brandChoice || null;

    if (brandChoice === "__other__") {
      if (!newBrandName) {
        throw new Error("Please enter the new brand name.");
      }

      const existingBrand =
        window.shelfControlData.brands.find(
          brand =>
            brand.brand_name.toLowerCase() ===
            newBrandName.toLowerCase()
        );

      if (existingBrand) {
        brandId = existingBrand.id;
      } else {
        const { data: newBrand, error: brandError } =
          await supabaseClient
            .from("brands")
            .insert({
              brand_name: newBrandName
            })
            .select()
            .single();

        if (brandError) throw brandError;

        brandId = newBrand.id;
      }
    }

    const { data: newItem, error: itemError } =
      await supabaseClient
        .from("inventory_items")
        .insert({
          item_name: itemName,
          brand_id: brandId,
          category_id: categoryId,
          station,
          base_unit: baseUnit,
          minimum_stock: minimumStock,
          description: description || null,
          is_active: true
        })
        .select()
        .single();

    if (itemError) throw itemError;

    if (packageOptions.length > 0) {
      const packageRecords = packageOptions.map(option => ({
        ...option,
        item_id: newItem.id,
        is_active: true
      }));

      const { error: packageError } = await supabaseClient
        .from("item_packages")
        .insert(packageRecords);

      if (packageError) {
        throw new Error(
          "The item was saved, but its package options could not be saved. Refresh the catalog and check the item before retrying. Details: " +
          packageError.message
        );
      }
    }

    await loadInventoryData();

    closeAddItemModal();

    pageContainer.innerHTML = renderInventoryPage();

    showToast("Inventory item added successfully.");

  } catch (error) {
    console.error("Save inventory item error:", error);

    errorBox.textContent =
      error.message || "Something went wrong while saving.";

    saveButton.disabled = false;
    saveButton.textContent = "Save Item";
  }
}

/* =========================================
   EDIT INVENTORY ITEM
========================================= */

function renderEditPackageRow(option) {
  return `
    <div
      class="sc-package-row"
      data-package-id="${escapeHTML(option?.id || "")}">

      <div class="sc-form-field">
        <label>Package name</label>

        <input
          class="package-name"
          value="${escapeHTML(option?.package_name || "")}"
        />
      </div>

      <div class="sc-form-field">
        <label>Package quantity</label>

        <input
          class="package-quantity"
          type="number"
          min="0.001"
          step="0.001"
          value="${escapeHTML(option?.package_quantity ?? "")}"
        />
      </div>

      <div class="sc-form-field">
        <label>Package unit</label>

        <input
          class="package-unit"
          value="${escapeHTML(option?.package_unit || "")}"
        />
      </div>

      <div class="sc-form-field">
        <label>Base quantity</label>

        <input
          class="package-base-quantity"
          type="number"
          min="0.001"
          step="0.001"
          value="${escapeHTML(option?.base_quantity ?? "")}"
        />
      </div>

      <button
        type="button"
        class="sc-remove-package"
        aria-label="Remove package">
        &times;
      </button>

    </div>
  `;
}

function renderEditItemModal(item) {
  const categories = window.shelfControlData?.categories || [];
  const brands = window.shelfControlData?.brands || [];

  const selectedCategory = categories.find(
    category => category.id === item.category_id
  );

  const parentCategory = selectedCategory?.parent_category_id
    ? categories.find(
        category => category.id === selectedCategory.parent_category_id
      )
    : selectedCategory;

  const mainCategoryId = parentCategory?.id || "";

  const subcategoryId = selectedCategory?.parent_category_id
    ? selectedCategory.id
    : "";

  const mainCategories = categories.filter(
    category => !category.parent_category_id
  );

  const subcategories = categories.filter(
    category => category.parent_category_id === mainCategoryId
  );

  return `
    <div class="sc-modal-backdrop" id="editItemModal">

      <section class="sc-modal">

        <div class="sc-modal-header">

          <div>
            <div class="eyebrow">INVENTORY MANAGEMENT</div>
            <h2>Edit inventory item</h2>
            <p>Update this item's catalog information.</p>
          </div>

          <button
            type="button"
            class="sc-modal-close"
            id="closeEditItem"
            aria-label="Close">
            &times;
          </button>

        </div>

        <form
          id="editItemForm"
          data-item-id="${escapeHTML(item.id)}">

          <div class="sc-form-grid">

            <div class="sc-form-field sc-form-full">
              <label for="editItemName">Item name *</label>

              <input
                id="editItemName"
                value="${escapeHTML(item.item_name)}"
                required
              />
            </div>

            <div class="sc-form-field">
              <label for="editItemBrand">Brand</label>

              <select id="editItemBrand">

                <option value="">No brand / Not specified</option>

                ${brands.map(brand => `
                  <option
                    value="${escapeHTML(brand.id)}"
                    ${brand.id === item.brand_id ? "selected" : ""}>
                    ${escapeHTML(brand.brand_name)}
                  </option>
                `).join("")}

              </select>
            </div>

            <div class="sc-form-field">
              <label for="editItemCategory">Main category *</label>

              <select id="editItemCategory" required>

                ${mainCategories.map(category => `
                  <option
                    value="${escapeHTML(category.id)}"
                    ${category.id === mainCategoryId ? "selected" : ""}>
                    ${escapeHTML(category.category_name)}
                  </option>
                `).join("")}

              </select>
            </div>

            <div class="sc-form-field">
              <label for="editItemSubcategory">Subcategory</label>

              <select
                id="editItemSubcategory"
                ${subcategories.length ? "" : "disabled"}>

                <option value="">No subcategory</option>

                ${subcategories.map(category => `
                  <option
                    value="${escapeHTML(category.id)}"
                    ${category.id === subcategoryId ? "selected" : ""}>
                    ${escapeHTML(category.category_name)}
                  </option>
                `).join("")}

              </select>
            </div>

            <div class="sc-form-field">
              <label for="editItemStation">Station *</label>

              <select id="editItemStation" required>

                <option value="BAR"
                  ${item.station === "BAR" ? "selected" : ""}>
                  BAR
                </option>

                <option value="KITCHEN"
                  ${item.station === "KITCHEN" ? "selected" : ""}>
                  KITCHEN
                </option>

                <option value="NON-FOOD SUPPLIES"
                  ${item.station === "NON-FOOD SUPPLIES" ? "selected" : ""}>
                  NON-FOOD SUPPLIES
                </option>

              </select>
            </div>

            <div class="sc-form-field">
              <label for="editItemUnit">Base unit *</label>

              <select id="editItemUnit" required>

                ${["pcs", "g", "kg", "ml", "L"].map(unit => `
                  <option
                    value="${unit}"
                    ${item.base_unit === unit ? "selected" : ""}>
                    ${unit}
                  </option>
                `).join("")}

              </select>
            </div>

            <div class="sc-form-field">
              <label for="editItemMinimum">Minimum stock</label>

              <input
                id="editItemMinimum"
                type="number"
                min="0"
                step="0.001"
                value="${escapeHTML(item.minimum_stock ?? 0)}"
              />

              <small>Measured in the selected base unit.</small>
            </div>

            <div class="sc-form-field sc-form-full">
              <label for="editItemDescription">Description</label>

              <textarea
                id="editItemDescription"
                rows="3">${escapeHTML(item.description || "")}</textarea>
            </div>

          </div>

          <div class="sc-package-section">

            <div class="sc-package-heading">

              <div>
                <h3>Package options</h3>
                <p>Edit existing sizes or add new ones.</p>
              </div>

              <button
                type="button"
                class="btn btn-secondary"
                id="addEditPackageRow">
                + Add package
              </button>

            </div>

            <div id="editPackageRows">

              ${
                item.packageOptions.length
                  ? item.packageOptions
                      .map(renderEditPackageRow)
                      .join("")
                  : renderEditPackageRow(null)
              }

            </div>

            <p class="sc-form-help">
              Removing a package option deactivates it rather
              than permanently deleting its database record.
            </p>

          </div>

          <div
            id="editItemError"
            class="sc-form-error"
            role="alert">
          </div>

          <div class="sc-modal-actions">

            <button
              type="button"
              class="btn btn-secondary"
              id="cancelEditItem">
              Cancel
            </button>

            <button
              type="submit"
              class="btn btn-primary"
              id="saveEditedItem">
              Save Changes
            </button>

          </div>

        </form>

      </section>
    </div>
  `;
}

function openEditItemModal(itemId) {
  if (document.getElementById("editItemModal")) return;

  const item = getInventoryDetails().find(
    entry => entry.id === itemId
  );

  if (!item) {
    showToast("Could not find this inventory item.");
    return;
  }

  document.body.insertAdjacentHTML(
    "beforeend",
    renderEditItemModal(item)
  );

  updateEditPackageRemoveButtons();
}

function closeEditItemModal() {
  document.getElementById("editItemModal")?.remove();
}

function updateEditSubcategoryOptions() {
  const parentId =
    document.getElementById("editItemCategory").value;

  const select =
    document.getElementById("editItemSubcategory");

  const subcategories =
    (window.shelfControlData?.categories || []).filter(
      category => category.parent_category_id === parentId
    );

  select.innerHTML = `
    <option value="">No subcategory</option>

    ${subcategories.map(category => `
      <option value="${escapeHTML(category.id)}">
        ${escapeHTML(category.category_name)}
      </option>
    `).join("")}
  `;

  select.disabled = subcategories.length === 0;
}

function addEditPackageRow() {
  const container = document.getElementById("editPackageRows");

  container.insertAdjacentHTML(
    "beforeend",
    renderEditPackageRow(null)
  );

  updateEditPackageRemoveButtons();
}

function updateEditPackageRemoveButtons() {
  const rows = document.querySelectorAll(
    "#editPackageRows .sc-package-row"
  );

  rows.forEach(row => {
    row.querySelector(".sc-remove-package").disabled =
      rows.length === 1;
  });
}

function getEditPackageFormData() {
  const rows = [
    ...document.querySelectorAll(
      "#editPackageRows .sc-package-row"
    )
  ];

  const packages = [];

  for (const row of rows) {
    const name =
      row.querySelector(".package-name").value.trim();

    const quantity =
      row.querySelector(".package-quantity").value;

    const unit =
      row.querySelector(".package-unit").value.trim();

    const baseQuantity =
      row.querySelector(".package-base-quantity").value;

    const values = [name, quantity, unit, baseQuantity];

    const hasAnyValue = values.some(value => value !== "");

    // Completely empty rows are ignored.
    if (!hasAnyValue) continue;

    if (values.some(value => value === "")) {
      throw new Error(
        "Complete all fields for each package option, or remove the empty row."
      );
    }

    if (
      !Number.isFinite(Number(quantity)) ||
      !Number.isFinite(Number(baseQuantity)) ||
      Number(quantity) <= 0 ||
      Number(baseQuantity) <= 0
    ) {
      throw new Error(
        "Package quantities must be greater than zero."
      );
    }

    packages.push({
      id: row.dataset.packageId || null,
      package_name: name,
      package_quantity: Number(quantity),
      package_unit: unit,
      base_quantity: Number(baseQuantity)
    });
  }

  return packages;
}

async function saveEditedInventoryItem(event) {
  event.preventDefault();

  const form = event.target;
  const itemId = form.dataset.itemId;

  const saveButton = document.getElementById("saveEditedItem");
  const errorBox = document.getElementById("editItemError");

  saveButton.disabled = true;
  saveButton.textContent = "Saving...";
  errorBox.textContent = "";

  try {
    const originalItem = getInventoryDetails().find(
      item => item.id === itemId
    );

    if (!originalItem) {
      throw new Error("The inventory item could not be found.");
    }

    const itemName =
      document.getElementById("editItemName").value.trim();

    const brandId =
      document.getElementById("editItemBrand").value || null;

    const categoryId =
      document.getElementById("editItemSubcategory").value ||
      document.getElementById("editItemCategory").value;

    const station =
      document.getElementById("editItemStation").value;

    const baseUnit =
      document.getElementById("editItemUnit").value;

    const minimumStock = Number(
      document.getElementById("editItemMinimum").value || 0
    );

    const description =
      document.getElementById("editItemDescription").value.trim();

    if (!itemName || !categoryId || !station || !baseUnit) {
      throw new Error("Please complete all required fields.");
    }

    if (!Number.isFinite(minimumStock) || minimumStock < 0) {
      throw new Error("Minimum stock cannot be negative.");
    }

    const packages = getEditPackageFormData();

    // Update the main inventory item.
    const { error: itemError } = await supabaseClient
      .from("inventory_items")
      .update({
        item_name: itemName,
        brand_id: brandId,
        category_id: categoryId,
        station,
        base_unit: baseUnit,
        minimum_stock: minimumStock,
        description: description || null
      })
      .eq("id", itemId);

    if (itemError) throw itemError;

    const originalPackageIds = new Set(
      originalItem.packageOptions.map(option => option.id)
    );

    const retainedPackageIds = new Set(
      packages
        .filter(option => option.id)
        .map(option => option.id)
    );

    // Update existing package options.
    for (const option of packages.filter(option => option.id)) {
      const { error } = await supabaseClient
        .from("item_packages")
        .update({
          package_name: option.package_name,
          package_quantity: option.package_quantity,
          package_unit: option.package_unit,
          base_quantity: option.base_quantity
        })
        .eq("id", option.id)
        .eq("item_id", itemId);

      if (error) throw error;
    }

    // Insert newly added package options.
    const newPackages = packages
      .filter(option => !option.id)
      .map(option => ({
        item_id: itemId,
        package_name: option.package_name,
        package_quantity: option.package_quantity,
        package_unit: option.package_unit,
        base_quantity: option.base_quantity,
        is_active: true
      }));

    if (newPackages.length) {
      const { error } = await supabaseClient
        .from("item_packages")
        .insert(newPackages);

      if (error) throw error;
    }

    // Soft-deactivate removed package options.
    const removedPackageIds = [...originalPackageIds].filter(
      id => !retainedPackageIds.has(id)
    );

    if (removedPackageIds.length) {
      const { error } = await supabaseClient
        .from("item_packages")
        .update({ is_active: false })
        .in("id", removedPackageIds)
        .eq("item_id", itemId);

      if (error) throw error;
    }

    await loadInventoryData();

    closeEditItemModal();

    pageContainer.innerHTML = renderInventoryPage();

    showToast("Inventory item updated successfully.");

  } catch (error) {
    console.error("Edit inventory item error:", error);

    errorBox.textContent =
      error.message ||
      "Something went wrong while updating this item.";

    saveButton.disabled = false;
    saveButton.textContent = "Save Changes";
  }
}

/* =========================================
   ARCHIVE INVENTORY ITEM
========================================= */

async function archiveInventoryItem(itemId) {
  const item = getInventoryDetails().find(
    entry => entry.id === itemId
  );

  if (!item) {
    showToast("Could not find this inventory item.");
    return;
  }

  const confirmed = window.confirm(
    `Archive "${item.item_name}"?\n\n` +
    "This will remove it from the active inventory catalog. " +
    "Its database record will be preserved."
  );

  if (!confirmed) return;

  try {
    const { error } = await supabaseClient
      .from("inventory_items")
      .update({ is_active: false })
      .eq("id", itemId);

    if (error) throw error;

    await loadInventoryData();

    pageContainer.innerHTML = renderInventoryPage();

    showToast("Inventory item archived.");

  } catch (error) {
    console.error("Archive inventory item error:", error);

    showToast(
      error.message || "Could not archive this item."
    );
  }
}

/* =========================================
   INVENTORY FILTERS
========================================= */

function applyInventoryFilters() {
  const searchValue = (
    document.getElementById("inventorySearch")?.value || ""
  ).toLowerCase().trim();

  const categoryValue =
    document.getElementById("inventoryCategoryFilter")?.value || "";

  const stationValue =
    document.getElementById("inventoryStationFilter")?.value || "";

  const allItems = getInventoryDetails();

  const filteredItems = allItems.filter(item => {
    const matchesSearch =
      (item.item_name || "").toLowerCase().includes(searchValue) ||
      item.brandName.toLowerCase().includes(searchValue);

    const category = (
      window.shelfControlData?.categories || []
    ).find(entry => entry.id === item.category_id);

    const categoryId =
      category?.parent_category_id || category?.id;

    const matchesCategory =
      !categoryValue || categoryId === categoryValue;

    const matchesStation =
      !stationValue || item.station === stationValue;

    return matchesSearch && matchesCategory && matchesStation;
  });

  const tableBody =
    document.getElementById("inventoryTableBody");

  const resultCount =
    document.getElementById("inventoryResultCount");

  if (tableBody) {
    tableBody.innerHTML = renderInventoryRows(filteredItems);
  }

  if (resultCount) {
    resultCount.textContent =
      `Showing ${filteredItems.length} of ${allItems.length} records`;
  }
}

/* =========================================
   NAVIGATION
========================================= */

function navigateTo(pageKey) {
  const page = pages[pageKey];

  if (!page) return;

  breadcrumbCurrent.textContent = page.title;

  if (pageKey === "dashboard") {
    pageContainer.innerHTML = renderDashboard();
  } else if (pageKey === "inventory") {
    pageContainer.innerHTML = renderInventoryPage();
  } else {
    pageContainer.innerHTML = renderPlaceholder(page);
  }

  document.querySelectorAll(".nav-link").forEach(link => {
    link.classList.toggle(
      "active",
      link.dataset.page === pageKey
    );
  });

  closeSidebar();

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    navigateTo(link.dataset.page);
  });
});

/* =========================================
   MOBILE SIDEBAR
========================================= */

function openSidebar() {
  sidebar.classList.add("open");
  sidebarBackdrop.classList.add("show");
}

function closeSidebar() {
  sidebar.classList.remove("open");
  sidebarBackdrop.classList.remove("show");
}

document.getElementById("menuToggle")
  .addEventListener("click", openSidebar);

document.getElementById("sidebarClose")
  .addEventListener("click", closeSidebar);

sidebarBackdrop.addEventListener("click", closeSidebar);

/* =========================================
   TOAST NOTIFICATIONS
========================================= */

function showToast(message) {
  clearTimeout(toastTimeout);

  toast.textContent = message;
  toast.classList.add("show");

  toastTimeout = setTimeout(() => {
    toast.classList.remove("show");
  }, 2800);
}

/* =========================================
   ALL CLICK EVENTS
========================================= */

document.addEventListener("click", event => {

  // Open Add Item modal.
  if (event.target.closest("#openAddItem")) {
    openAddItemModal();
    return;
  }

  // Close Add Item modal.
  if (
    event.target.closest("#closeAddItem") ||
    event.target.closest("#cancelAddItem")
  ) {
    closeAddItemModal();
    return;
  }

  // Close Add Item modal by clicking backdrop.
  if (event.target.id === "addItemModal") {
    closeAddItemModal();
    return;
  }

  // Add package row in Add Item modal.
  if (event.target.closest("#addPackageRow")) {
    addPackageRow();
    return;
  }

  // Open Edit Item modal.
  const editButton = event.target.closest("[data-edit-item]");

  if (editButton) {
    openEditItemModal(editButton.dataset.editItem);
    return;
  }

  // Archive inventory item.
  const archiveButton = event.target.closest("[data-archive-item]");

  if (archiveButton) {
    archiveInventoryItem(archiveButton.dataset.archiveItem);
    return;
  }

  // Close Edit Item modal.
  if (
    event.target.closest("#closeEditItem") ||
    event.target.closest("#cancelEditItem")
  ) {
    closeEditItemModal();
    return;
  }

  // Close Edit Item modal by clicking backdrop.
  if (event.target.id === "editItemModal") {
    closeEditItemModal();
    return;
  }

  // Add package row in Edit Item modal.
  if (event.target.closest("#addEditPackageRow")) {
    addEditPackageRow();
    return;
  }

  // Remove package row from either modal.
  const removePackageButton =
    event.target.closest(".sc-remove-package");

  if (removePackageButton) {
    const row = removePackageButton.closest(".sc-package-row");

    if (row) {
      const container = row.parentElement;

      row.remove();

      if (container.id === "newPackageRows") {
        updatePackageRemoveButtons();
      }

      if (container.id === "editPackageRows") {
        updateEditPackageRemoveButtons();
      }
    }

    return;
  }

  // Refresh inventory.
  if (event.target.closest("#refreshInventory")) {
    const button = event.target.closest("#refreshInventory");

    button.disabled = true;
    button.textContent = "Refreshing...";

    loadInventoryData()
      .then(() => {
        pageContainer.innerHTML = renderInventoryPage();
        showToast("Inventory refreshed successfully.");
      })
      .catch(error => {
        console.error("Refresh inventory error:", error);

        showToast("Could not refresh inventory.");

        button.disabled = false;
        button.textContent = "↻ Refresh";
      });

    return;
  }

  // Dashboard navigation links.
  const pageLink = event.target.closest("[data-page-link]");

  if (pageLink) {
    navigateTo(pageLink.dataset.pageLink);
    return;
  }

  // Demo action buttons.
  const actionButton = event.target.closest("[data-action]");

  if (actionButton) {
    const actions = {
      export: "Export functionality will be added in a later milestone.",
      "stock-in": "Stock In form will be built in the next workflow milestone.",
      "stock-out": "Stock Out form will be built in a later milestone.",
      opened: "Mark as Opened workflow is coming next.",
      count: "Weekly Stock Count workflow is coming next."
    };

    showToast(
      actions[actionButton.dataset.action] || "Coming soon."
    );
  }

});

/* =========================================
   NOTIFICATION BUTTON
========================================= */

document.getElementById("notificationButton")
  .addEventListener("click", () => {
    showToast("Notifications will be connected in a later milestone.");
  });

/* =========================================
   FORM SUBMISSION EVENTS
========================================= */

document.addEventListener("submit", event => {

  if (event.target.id === "addItemForm") {
    saveInventoryItem(event);
    return;
  }

  if (event.target.id === "editItemForm") {
    saveEditedInventoryItem(event);
    return;
  }

});

/* =========================================
   CHANGE EVENTS
========================================= */

document.addEventListener("change", event => {

  // Add Item: brand selection.
  if (event.target.id === "newItemBrand") {
    const isOther = event.target.value === "__other__";

    document.getElementById("newBrandField").hidden = !isOther;

    if (!isOther) {
      document.getElementById("newBrandName").value = "";
    }
  }

  // Add Item: main category selection.
  if (event.target.id === "newItemCategory") {
    updateSubcategoryOptions();
  }

  // Edit Item: main category selection.
  if (event.target.id === "editItemCategory") {
    updateEditSubcategoryOptions();
  }

  // Inventory filters.
  if (
    event.target.id === "inventoryCategoryFilter" ||
    event.target.id === "inventoryStationFilter"
  ) {
    applyInventoryFilters();
  }

});

/* =========================================
   INVENTORY SEARCH
========================================= */

document.addEventListener("input", event => {
  if (event.target.id === "inventorySearch") {
    applyInventoryFilters();
  }
});

/* =========================================
   INITIALIZE APP
========================================= */

navigateTo("dashboard");

console.log("Shelf Control frontend initialized.");
console.log(
  "Inventory catalog: Supabase connected. Dashboard summary: demo data."
);
