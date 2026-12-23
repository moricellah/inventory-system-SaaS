const authScreen = document.createElement("div");
authScreen.id = "sc-auth-screen";

authScreen.innerHTML = `
    <div class="auth-card">
        <div class="auth-brand">
            <div class="auth-logo">S</div>
            <h1>Shelf Control</h1>
            <p>Inventory management made simple.</p>
        </div>

        <div class="auth-heading">
            <h2>Welcome back</h2>
            <p>Sign in to access your management dashboard.</p>
        </div>

        <form id="login-form">
            <label for="login-email">Email address</label>
            <input
                type="email"
                id="login-email"
                placeholder="you@example.com"
                autocomplete="username"
                required
            />

            <label for="login-password">Password</label>
            <input
                type="password"
                id="login-password"
                placeholder="Enter your password"
                autocomplete="current-password"
                required
            />

            <p id="login-error" role="alert"></p>

            <button type="submit" id="login-button">
                Sign In
            </button>
        </form>

        <p class="auth-footer">
            Authorized management access only.
        </p>
    </div>
`;

document.body.appendChild(authScreen);

const loginForm = document.getElementById("login-form");
const loginButton = document.getElementById("login-button");
const loginError = document.getElementById("login-error");

function showLoginError(message) {
    loginError.textContent = message;
}

async function verifyManagementAccess() {
    const { data: { user }, error: authError } =
        await supabaseClient.auth.getUser();

    if (authError || !user) {
        return false;
    }

    const { data, error } = await supabaseClient
        .from("management_users")
        .select("id, full_name, role, is_active")
        .eq("auth_user_id", user.id)
        .eq("is_active", true)
        .maybeSingle();

    if (error || !data) {
        await supabaseClient.auth.signOut();
        return false;
    }

    window.currentManagementUser = data;

    return true;
}

async function unlockDashboard() {
    const hasAccess = await verifyManagementAccess();

    if (hasAccess) {
        document.body.classList.add("sc-authenticated");
        authScreen.remove();

        try {
            await loadInventoryData();
        } catch (error) {
            console.error("Could not load inventory data.");
        }

        return true;
    }

    return false;
}
loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    loginButton.disabled = true;
    loginButton.textContent = "Signing in...";
    showLoginError("");

    const email = document.getElementById("login-email").value.trim();
    const password = document.getElementById("login-password").value;

    const { error } = await supabaseClient.auth.signInWithPassword({
        email,
        password
    });

    if (error) {
        showLoginError("Incorrect email or password. Please try again.");
        loginButton.disabled = false;
        loginButton.textContent = "Sign In";
        return;
    }

    const hasAccess = await unlockDashboard();

    if (!hasAccess) {
        showLoginError(
            "This account does not have active management access."
        );
        loginButton.disabled = false;
        loginButton.textContent = "Sign In";
    }
});

// Check whether an existing session is already available.
unlockDashboard();

// Keep the dashboard locked if the user signs out.
supabaseClient.auth.onAuthStateChange((event) => {
    if (event === "SIGNED_OUT") {
        document.body.classList.remove("sc-authenticated");

        if (!document.getElementById("sc-auth-screen")) {
            location.reload();
        }
    }
});