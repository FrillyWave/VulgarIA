const loginView = document.getElementById("loginView");
const registerView = document.getElementById("registerView");
const logoText = document.getElementById("logoText");

const switchToRegister = document.getElementById("switchToRegister");
const switchToLogin = document.getElementById("switchToLogin");

const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

const loginFeedback = document.getElementById("loginFeedback");
const registerFeedback = document.getElementById("registerFeedback");

function showLogin() {
  loginView.classList.remove("hidden");
  registerView.classList.add("hidden");
  logoText.textContent = "Logo - Connexion";
  clearFeedback();
}

function showRegister() {
  registerView.classList.remove("hidden");
  loginView.classList.add("hidden");
  logoText.textContent = "Logo - Creer un compte";
  clearFeedback();
}

function clearFeedback() {
  loginFeedback.textContent = "";
  loginFeedback.className = "feedback";
  registerFeedback.textContent = "";
  registerFeedback.className = "feedback";
}

function setFeedback(target, message, type = "error") {
  target.textContent = message;
  target.className = `feedback ${type}`;
}

switchToRegister.addEventListener("click", showRegister);
switchToLogin.addEventListener("click", showLogin);

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  clearFeedback();

  const identity = document.getElementById("loginIdentity").value.trim();
  const password = document.getElementById("loginPassword").value.trim();

  if (!identity || !password) {
    setFeedback(loginFeedback, "Veuillez remplir tous les champs.");
    return;
  }

  setFeedback(loginFeedback, "Connexion réussie (démo frontend).", "success");
});

registerForm.addEventListener("submit", (event) => {
  event.preventDefault();
  clearFeedback();

  const firstName = document.getElementById("firstName").value.trim();
  const lastName = document.getElementById("lastName").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const email = document.getElementById("registerEmail").value.trim();
  const password = document.getElementById("registerPassword").value.trim();
  const confirm = document.getElementById("confirmPassword").value.trim();

  if (!firstName || !lastName || !phone || !email || !password || !confirm) {
    setFeedback(registerFeedback, "Veuillez remplir tous les champs.");
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    setFeedback(registerFeedback, "Adresse email invalide.");
    return;
  }

  const passwordRegex = /^(?=.*\d).{8,}$/;
  if (!passwordRegex.test(password)) {
    setFeedback(registerFeedback, "Le mot de passe doit contenir au moins un chiffre et 8 caractères.");
    return;
  }

  if (password !== confirm) {
    setFeedback(registerFeedback, "Les mots de passe ne correspondent pas.");
    return;
  }

  setFeedback(registerFeedback, "Compte créé avec succès (démo frontend).", "success");
});

showLogin();
