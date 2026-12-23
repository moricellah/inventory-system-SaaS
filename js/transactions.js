
/* =========================================
   SHELF CONTROL — STOCK TRANSACTIONS
========================================= */

let transactionStaff = [];
let transactionHistory = [];

const transactionReasons = [
    { value: "EXPIRED", label: "Expired" },
    { value: "DAMAGED", label: "Damaged" },
    { value: "MISSING", label: "Missing" },
    { value: "OTHER", label: "Other" }
];

/* =========================================
   HELPERS
========================================= */

function transactionEscape(value) {
    return escapeHTML(value ?? "");
}

function transactionFormatDate(value) {
    if (!value) return "—";

    return new Intl.DateTimeFormat("en-PH", {
        dateStyle: "medium",
        timeStyle: "short"
    }).format(new Date(value));
}

function transactionFormatNumber(value) {
    return Number(value || 0).toLocaleString("en-PH", {
        maximumFractionDigits: 3
    });
}

function getTransactionItems() {
    return window.shelfControlData?.items || [];
}

function getTransactionPackages(itemId) {
    return (window.shelfControlData?.packages || [])
        .filter(option => option.item_id === itemId);
}

function getTransactionStock(itemId) {
    return (window.shelfControlData?.stock || [])
        .find(record => record.item_id === itemId);
}

/* =========================================
   LOAD TRANSACTION DATA
========================================= */

async function loadTransactionPageData() {
    const [staffResult, historyResult] = await Promise.all([
        supabaseClient
            .from("staff_members")
            .select("id, full_name")
            .eq("is_active", true)
            .order("full_name"),

        supabaseClient
            .from("inventory_transactions")
            .select(`
                *,
                inventory_items (
                    item_name,
                    base_unit
                )
            `)
            .order("created_at", { ascending: false })
            .limit(100)
    ]);

    if (staffResult.error) throw staffResult.error;
    if (historyResult.error) throw historyResult.error;

    transactionStaff = staffResult.data || [];
    transactionHistory = historyResult.data || [];
}

/* =========================================
   TRANSACTION PAGE
========================================= */

function renderTransactionsPage() {
    const items = getTransactionItems();
    const stock = window.shelfControlData?.stock || [];

    const totalTransactions = transactionHistory.length;

    const stockInCount = transactionHistory.filter(
        entry => entry.transaction_type === "STOCK_IN"
    ).length;

    const stockOutCount = transactionHistory.filter(
        entry =>
            entry.transaction_type === "STOCK_OUT" ||
            entry.transaction_type === "OPENED"
    ).length;

    return `
        <section class="page-heading">

            <div>
                <div class="eyebrow">STOCK MOVEMENT</div>
                <h1>Stock transactions.</h1>
                <p>
                    Record deliveries, stock usage, and inventory movements.
                </p>
            </div>

            <div class="heading-actions">
                <button
                    type="button"
                    class="btn btn-secondary"
                    id="refreshTransactions">
                    ↻ Refresh
                </button>

                <button
                    type="button"
                    class="btn btn-primary"
                    id="openTransactionForm">
                    ${icon("plus")}
                    New Transaction
                </button>
            </div>

        </section>

        <section class="inventory-overview">

            <div class="inventory-overview-card">
                <span class="inventory-overview-label">
                    Total transactions
                </span>

                <strong>${totalTransactions}</strong>

                <span class="inventory-overview-description">
                    Latest 100 records
                </span>
            </div>

            <div class="inventory-overview-card">
                <span class="inventory-overview-label">
                    Stock-ins
                </span>

                <strong>${stockInCount}</strong>

                <span class="inventory-overview-description">
                    Recorded deliveries
                </span>
            </div>

            <div class="inventory-overview-card">
                <span class="inventory-overview-label">
                    Stock-outs and opened
                </span>

                <strong>${stockOutCount}</strong>

                <span class="inventory-overview-description">
                    Recorded deductions
                </span>
            </div>

            <div class="inventory-overview-card">
                <span class="inventory-overview-label">
                    Active inventory items
                </span>

                <strong>${items.length}</strong>

                <span class="inventory-overview-description">
                    Catalog records
                </span>
            </div>

        </section>

        <section class="panel inventory-panel">

            <div class="panel-header">
                <div>
                    <h2 class="panel-title">Transaction history</h2>
                    <p class="panel-subtitle">
                        Latest inventory movements and recorded activity.
                    </p>
                </div>
            </div>

            <div class="inventory-filters">

                <input
                    type="search"
                    id="transactionSearch"
                    placeholder="Search item..."
                    aria-label="Search transactions"
                />

                <select
                    id="transactionTypeFilter"
                    aria-label="Filter transaction type">

                    <option value="">All transaction types</option>
                    <option value="STOCK_IN">Stock In</option>
                    <option value="STOCK_OUT">Stock Out</option>
                    <option value="OPENED">Opened</option>
                    <option value="ADJUSTMENT">Adjustment</option>

                </select>

            </div>

            <div class="table-wrap">

                <table class="data-table">

                    <thead>
                        <tr>
                            <th>Date and time</th>
                            <th>Item</th>
                            <th>Transaction</th>
                            <th>Quantity change</th>
                            <th>Reason</th>
                            <th>Recorded by</th>
                        </tr>
                    </thead>

                    <tbody id="transactionTableBody">
                        ${renderTransactionRows(transactionHistory)}
                    </tbody>

                </table>

            </div>

            <div class="inventory-table-footer">
                Showing ${totalTransactions} recent transactions
            </div>

        </section>

        <div id="transactionModalContainer"></div>
    `;
}

/* =========================================
   TRANSACTION HISTORY ROWS
========================================= */

function renderTransactionRows(records) {
    if (!records.length) {
        return `
            <tr>
                <td colspan="6">
                    <div class="inventory-empty">
                        <div class="inventory-empty-icon">
                            ${icon("clipboard")}
                        </div>

                        <h3>No transactions yet</h3>

                        <p>
                            Your stock movements will appear here
                            after the first transaction is recorded.
                        </p>
                    </div>
                </td>
            </tr>
        `;
    }

    return records.map(record => {
        const itemName =
            record.inventory_items?.item_name || "Unknown item";

        const baseUnit =
            record.inventory_items?.base_unit || "";

        const quantity = Number(record.quantity_change || 0);

        const isPositive = quantity > 0;

        const typeLabels = {
            STOCK_IN: "Stock In",
            STOCK_OUT: "Stock Out",
            OPENED: "Opened",
            ADJUSTMENT: "Adjustment"
        };

        const typeClasses = {
            STOCK_IN: "stock-in",
            STOCK_OUT: "stock-out",
            OPENED: "stock-out",
            ADJUSTMENT: "request"
        };

        const reasonLabels = {
            OPENED_FOR_USE: "Opened for use",
            EXPIRED: "Expired",
            DAMAGED: "Damaged",
            MISSING: "Missing",
            OTHER: "Other",
            PHYSICAL_COUNT: "Physical count"
        };

        const staffName =
            record.staff_name_snapshot || "Management entry";

        return `
            <tr>

                <td>
                    ${transactionEscape(
                        transactionFormatDate(record.created_at)
                    )}
                </td>

                <td>
                    <div class="inventory-item-name">
                        ${transactionEscape(itemName)}
                    </div>

                    <div class="inventory-item-subtitle">
                        ${transactionEscape(record.package_name_snapshot || "")}
                    </div>
                </td>

                <td>
                    <span class="status-pill ${
                        typeClasses[record.transaction_type] || ""
                    }">
                        ${
                            typeLabels[record.transaction_type] ||
                            transactionEscape(record.transaction_type)
                        }
                    </span>
                </td>

                <td>
                    <span class="${
                        isPositive ? "stock-number stock-warning" :
                        "stock-number stock-critical"
                    }">
                        ${isPositive ? "+" : ""}
                        ${transactionFormatNumber(quantity)}
                        ${transactionEscape(baseUnit)}
                    </span>
                </td>

                <td>
                    ${transactionEscape(
                        reasonLabels[record.reason] || "—"
                    )}
                </td>

                <td>
                    ${transactionEscape(staffName)}
                </td>

            </tr>
        `;
    }).join("");
}

/* =========================================
   TRANSACTION FORM
========================================= */

function renderTransactionModal() {
    const items = getTransactionItems();

    return `
        <div class="sc-modal-backdrop" id="transactionModal">

            <section class="sc-modal">

                <div class="sc-modal-header">

                    <div>
                        <div class="eyebrow">STOCK MOVEMENT</div>
                        <h2>Record transaction</h2>
                        <p>
                            Record a movement in your inventory.
                        </p>
                    </div>

                    <button
                        type="button"
                        class="sc-modal-close"
                        id="closeTransactionModal"
                        aria-label="Close">
                        &times;
                    </button>

                </div>

                <form id="transactionForm">

                    <div class="sc-form-grid">

                        <div class="sc-form-field sc-form-full">
                            <label for="transactionType">
                                Transaction type *
                            </label>

                            <select id="transactionType" required>
                                <option value="STOCK_IN">Stock In</option>
                                <option value="STOCK_OUT">Stock Out</option>
                                <option value="OPENED">Mark as Opened</option>
                            </select>
                        </div>

                        <div class="sc-form-field sc-form-full">
                            <label for="transactionItem">
                                Inventory item *
                            </label>

                            <select id="transactionItem" required>
                                <option value="">Select inventory item</option>

                                ${items.map(item => `
                                    <option value="${transactionEscape(item.id)}">
                                        ${transactionEscape(item.item_name)}
                                    </option>
                                `).join("")}

                            </select>
                        </div>

                        <div
                            class="sc-form-field sc-form-full"
                            id="transactionCurrentStockField">

                            <label>Current recorded stock</label>

                            <div id="transactionCurrentStock">
                                Select an inventory item.
                            </div>

                            <small>
                                This is calculated from recorded transactions.
                            </small>
                        </div>

                        <div
                            class="sc-form-field sc-form-full"
                            id="transactionPackageField">

                            <label for="transactionPackage">
                                Package option *
                            </label>

                            <select id="transactionPackage">
                                <option value="">
                                    Select a package size
                                </option>
                            </select>

                            <small>
                                Package quantities are converted into
                                the item's base unit.
                            </small>
                        </div>

                        <div
                            class="sc-form-field sc-form-full"
                            id="transactionPackageCountField">

                            <label for="transactionPackageCount">
                                Number of packages *
                            </label>

                            <input
                                id="transactionPackageCount"
                                type="number"
                                min="1"
                                step="1"
                                placeholder="e.g. 5"
                            />

                        </div>

                        <div
                            class="sc-form-field sc-form-full"
                            id="transactionQuantityField"
                            hidden>

                            <label for="transactionQuantity">
                                Quantity to deduct *
                            </label>

                            <input
                                id="transactionQuantity"
                                type="number"
                                min="0.001"
                                step="0.001"
                                placeholder="Enter quantity in base unit"
                            />

                            <small id="transactionQuantityUnit">
                                Enter the amount in the item's base unit.
                            </small>

                        </div>

                        <div
                            class="sc-form-field sc-form-full"
                            id="transactionReasonField"
                            hidden>

                            <label for="transactionReason">
                                Reason for stock-out *
                            </label>

                            <select id="transactionReason">
                                <option value="">Select reason</option>

                                ${transactionReasons.map(reason => `
                                    <option value="${reason.value}">
                                        ${reason.label}
                                    </option>
                                `).join("")}

                            </select>

                        </div>

                        <div
                            class="sc-form-field sc-form-full"
                            id="transactionOtherReasonField"
                            hidden>

                            <label for="transactionOtherReason">
                                Explain the reason *
                            </label>

                            <input
                                id="transactionOtherReason"
                                type="text"
                                placeholder="Provide an explanation"
                            />

                        </div>

                        <div class="sc-form-field sc-form-full">
                            <label for="transactionStaff">
                                Recorded for staff member
                            </label>

                            <select id="transactionStaff">
                                <option value="">
                                    Management entry / Not specified
                                </option>

                                ${transactionStaff.map(staff => `
                                    <option value="${transactionEscape(staff.id)}">
                                        ${transactionEscape(staff.full_name)}
                                    </option>
                                `).join("")}

                            </select>

                            <small>
                                Select the staff member responsible
                                for this stock movement.
                            </small>
                        </div>

                        <div class="sc-form-field sc-form-full">
                            <label for="transactionNotes">
                                Notes
                            </label>

                            <textarea
                                id="transactionNotes"
                                rows="3"
                                placeholder="Optional additional details...">
                            </textarea>
                        </div>

                    </div>

                    <div
                        id="transactionFormError"
                        class="sc-form-error"
                        role="alert">
                    </div>

                    <div class="sc-modal-actions">

                        <button
                            type="button"
                            class="btn btn-secondary"
                            id="cancelTransaction">
                            Cancel
                        </button>

                        <button
                            type="submit"
                            class="btn btn-primary"
                            id="saveTransaction">
                            Save Transaction
                        </button>

                    </div>

                </form>

            </section>

        </div>
    `;
}

/* =========================================
   OPEN AND CLOSE FORM
========================================= */

async function openTransactionModal() {
    if (document.getElementById("transactionModal")) return;

    document.getElementById("transactionModalContainer")
        ?.insertAdjacentHTML(
            "beforeend",
            renderTransactionModal()
        );

    updateTransactionForm();

    updateTransactionItemDetails();
}

function closeTransactionModal() {
    document.getElementById("transactionModal")?.remove();
}

/* =========================================
   DYNAMIC FORM FIELDS
========================================= */

function updateTransactionForm() {
    const type =
        document.getElementById("transactionType")?.value;

    if (!type) return;

    const packageField =
        document.getElementById("transactionPackageField");

    const packageCountField =
        document.getElementById("transactionPackageCountField");

    const quantityField =
        document.getElementById("transactionQuantityField");

    const reasonField =
        document.getElementById("transactionReasonField");

    const otherReasonField =
        document.getElementById("transactionOtherReasonField");

    const packageSelect =
        document.getElementById("transactionPackage");

    const packageCount =
        document.getElementById("transactionPackageCount");

    const quantity =
        document.getElementById("transactionQuantity");

    const reason =
        document.getElementById("transactionReason");

    const otherReason =
        document.getElementById("transactionOtherReason");

    const usesPackage =
        type === "STOCK_IN" || type === "OPENED";

    packageField.hidden = !usesPackage;

    packageCountField.hidden = type !== "STOCK_IN";

    quantityField.hidden = type !== "STOCK_OUT";

    reasonField.hidden = type !== "STOCK_OUT";

    otherReasonField.hidden =
        type !== "STOCK_OUT" || reason.value !== "OTHER";

    packageSelect.required = usesPackage;

    packageCount.required = type === "STOCK_IN";

    quantity.required = type === "STOCK_OUT";

    reason.required = type === "STOCK_OUT";

    otherReason.required =
        type === "STOCK_OUT" && reason.value === "OTHER";

    if (type !== "STOCK_IN") {
        packageCount.value = "";
    }

    if (type !== "STOCK_OUT") {
        quantity.value = "";
        reason.value = "";
        otherReason.value = "";
    }

    if (!usesPackage) {
        packageSelect.value = "";
    }

    updateTransactionPackageOptions();
}

/* =========================================
   ITEM AND PACKAGE DETAILS
========================================= */

function updateTransactionItemDetails() {
    const itemId =
        document.getElementById("transactionItem")?.value;

    const stockDisplay =
        document.getElementById("transactionCurrentStock");

    const unitDisplay =
        document.getElementById("transactionQuantityUnit");

    if (!stockDisplay) return;

    const item = getTransactionItems().find(
        entry => entry.id === itemId
    );

    if (!item) {
        stockDisplay.textContent = "Select an inventory item.";

        if (unitDisplay) {
            unitDisplay.textContent =
                "Enter the amount in the item's base unit.";
        }

        updateTransactionPackageOptions();
        return;
    }

    const stockRecord = getTransactionStock(itemId);

    const currentStock = Number(
        stockRecord?.current_stock || 0
    );

    stockDisplay.textContent =
        `${transactionFormatNumber(currentStock)} ${item.base_unit}`;

    if (unitDisplay) {
        unitDisplay.textContent =
            `Enter the amount in ${item.base_unit}.`;
    }

    updateTransactionPackageOptions();
}

function updateTransactionPackageOptions() {
    const itemId =
        document.getElementById("transactionItem")?.value;

    const select =
        document.getElementById("transactionPackage");

    if (!select) return;

    const packages = getTransactionPackages(itemId);

    select.innerHTML = `
        <option value="">Select a package size</option>

        ${packages.map(option => `
            <option value="${transactionEscape(option.id)}">
                ${transactionEscape(option.package_name)}
                — ${transactionEscape(option.package_quantity)}
                ${transactionEscape(option.package_unit)}
                (${transactionEscape(option.base_quantity)} base units)
            </option>
        `).join("")}
    `;
}

/* =========================================
   SAVE TRANSACTION
========================================= */

async function saveInventoryTransaction(event) {
    event.preventDefault();

    const button =
        document.getElementById("saveTransaction");

    const errorBox =
        document.getElementById("transactionFormError");

    button.disabled = true;
    button.textContent = "Saving...";
    errorBox.textContent = "";

    try {
        const type =
            document.getElementById("transactionType").value;

        const itemId =
            document.getElementById("transactionItem").value;

        const packageId =
            document.getElementById("transactionPackage").value || null;

        const packageCountValue =
            document.getElementById("transactionPackageCount").value;

        const quantityValue =
            document.getElementById("transactionQuantity").value;

        const reason =
            document.getElementById("transactionReason").value || null;

        const otherReason =
            document.getElementById("transactionOtherReason").value.trim();

        const staffId =
            document.getElementById("transactionStaff").value || null;

        const notes =
            document.getElementById("transactionNotes").value.trim();

        if (!itemId) {
            throw new Error("Please select an inventory item.");
        }

        if (
            (type === "STOCK_IN" || type === "OPENED") &&
            !packageId
        ) {
            throw new Error("Please select a package option.");
        }

        if (
            type === "STOCK_IN" &&
            (
                !packageCountValue ||
                !Number.isInteger(Number(packageCountValue)) ||
                Number(packageCountValue) <= 0
            )
        ) {
            throw new Error(
                "Enter a valid whole number of packages."
            );
        }

        if (
            type === "STOCK_OUT" &&
            (
                !quantityValue ||
                !Number.isFinite(Number(quantityValue)) ||
                Number(quantityValue) <= 0
            )
        ) {
            throw new Error("Enter a valid stock-out quantity.");
        }

        if (type === "STOCK_OUT" && !reason) {
            throw new Error("Please select a stock-out reason.");
        }

        if (type === "STOCK_OUT" && reason === "OTHER" && !otherReason) {
            throw new Error("Please explain the other stock-out reason.");
        }

        const selectedItem = getTransactionItems().find(
            item => item.id === itemId
        );

        if (!selectedItem) {
            throw new Error("The selected inventory item is unavailable.");
        }

        // For a normal stock-out, prevent deducting more than recorded stock.
        if (type === "STOCK_OUT") {
            const currentStock = Number(
                getTransactionStock(itemId)?.current_stock || 0
            );

            if (Number(quantityValue) > currentStock) {
                throw new Error(
                    `Insufficient recorded stock. Current stock is ${transactionFormatNumber(currentStock)} ${selectedItem.base_unit}.`
                );
            }
        }

        const finalNotes = [
            notes,
            reason === "OTHER" ? `Other reason: ${otherReason}` : ""
        ].filter(Boolean).join("\n") || null;

        const { data, error } = await supabaseClient.rpc(
            "record_inventory_transaction",
            {
                p_item_id: itemId,
                p_transaction_type: type,
                p_package_id: packageId,
                p_package_count:
                    type === "STOCK_IN"
                        ? Number(packageCountValue)
                        : type === "OPENED"
                            ? 1
                            : null,
                p_quantity:
                    type === "STOCK_OUT"
                        ? Number(quantityValue)
                        : null,
                p_reason: reason,
                p_notes: finalNotes,
                p_staff_member_id: staffId
            }
        );

        if (error) throw error;

        // Reload catalog stock and transaction history.
        await loadInventoryData();
        await loadTransactionPageData();

        closeTransactionModal();

        pageContainer.innerHTML = renderTransactionsPage();

        showToast("Stock transaction recorded successfully.");

    } catch (error) {
        console.error("Save transaction error:", error);

        errorBox.textContent =
            error.message || "Could not save this transaction.";

        button.disabled = false;
        button.textContent = "Save Transaction";
    }
}

/* =========================================
   FILTER TRANSACTION HISTORY
========================================= */

function applyTransactionFilters() {
    const search = (
        document.getElementById("transactionSearch")?.value || ""
    ).toLowerCase().trim();

    const type =
        document.getElementById("transactionTypeFilter")?.value || "";

    const filtered = transactionHistory.filter(record => {
        const itemName =
            record.inventory_items?.item_name || "";

        const matchesSearch =
            itemName.toLowerCase().includes(search);

        const matchesType =
            !type || record.transaction_type === type;

        return matchesSearch && matchesType;
    });

    const body =
        document.getElementById("transactionTableBody");

    if (body) {
        body.innerHTML = renderTransactionRows(filtered);
    }
}

/* =========================================
   NAVIGATION INTEGRATION
========================================= */

// Preserve the original navigation function.
const originalShelfControlNavigateTo = navigateTo;

// Intercept only the Transactions page.
// All other pages continue using the original function.
navigateTo = function(pageKey) {
    if (pageKey !== "transactions") {
        originalShelfControlNavigateTo(pageKey);
        return;
    }

    breadcrumbCurrent.textContent = "Stock Transactions";

    closeSidebar();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    pageContainer.innerHTML = `
        <section class="page-heading">
            <div>
                <div class="eyebrow">STOCK MOVEMENT</div>
                <h1>Stock transactions.</h1>
                <p>Loading your transaction history...</p>
            </div>
        </section>
    `;

    loadTransactionPageData()
        .then(() => {
            pageContainer.innerHTML = renderTransactionsPage();
        })
        .catch(error => {
            console.error("Load transactions error:", error);

            pageContainer.innerHTML = `
                <section class="placeholder-panel">
                    <div class="placeholder-icon">
                        ${icon("clipboard")}
                    </div>

                    <h2>Could not load transactions</h2>

                    <p>
                        ${transactionEscape(error.message)}
                    </p>

                    <button
                        class="btn btn-primary"
                        id="retryTransactions">
                        Try again
                    </button>
                </section>
            `;
        });

    document.querySelectorAll(".nav-link").forEach(link => {
        link.classList.toggle(
            "active",
            link.dataset.page === "transactions"
        );
    });
};

/* =========================================
   TRANSACTION EVENTS
========================================= */

document.addEventListener("click", event => {

    if (event.target.closest("#openTransactionForm")) {
        openTransactionModal();
        return;
    }

    if (
        event.target.closest("#closeTransactionModal") ||
        event.target.closest("#cancelTransaction")
    ) {
        closeTransactionModal();
        return;
    }

    if (event.target.id === "transactionModal") {
        closeTransactionModal();
        return;
    }

    if (event.target.closest("#refreshTransactions")) {
        const button = event.target.closest("#refreshTransactions");

        button.disabled = true;
        button.textContent = "Refreshing...";

        Promise.all([
            loadInventoryData(),
            loadTransactionPageData()
        ])
            .then(() => {
                pageContainer.innerHTML = renderTransactionsPage();
                showToast("Transactions refreshed.");
            })
            .catch(error => {
                console.error(error);
                showToast("Could not refresh transactions.");
                button.disabled = false;
                button.textContent = "↻ Refresh";
            });

        return;
    }

    if (event.target.closest("#retryTransactions")) {
        navigateTo("transactions");
    }
});

document.addEventListener("change", event => {

    if (event.target.id === "transactionType") {
        updateTransactionForm();
    }

    if (event.target.id === "transactionItem") {
        updateTransactionItemDetails();
    }

    if (event.target.id === "transactionReason") {
        updateTransactionForm();
    }
});

document.addEventListener("input", event => {
    if (
        event.target.id === "transactionSearch" ||
        event.target.id === "transactionTypeFilter"
    ) {
        applyTransactionFilters();
    }
});

document.addEventListener("submit", event => {
    if (event.target.id === "transactionForm") {
        saveInventoryTransaction(event);
    }
});

console.log("Shelf Control transaction module initialized.");
