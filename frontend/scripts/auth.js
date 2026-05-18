// Image chargée depuis assets/
document.getElementById('heroImg').src = '../../assets/Authentification.png';

// Tab / view switching
const tabLogin = document.getElementById('tabLogin');
const tabRegister = document.getElementById('tabRegister');
const loginView = document.getElementById('loginView');
const registerView = document.getElementById('registerView');
const switchToReg = document.getElementById('switchToRegister');
const switchToLog = document.getElementById('switchToLogin');
const continueAsGuestBtn = document.getElementById('continueAsGuest');

function showLogin() {
  loginView.classList.add('active');
  registerView.classList.remove('active');
  tabLogin.classList.add('active');
  tabRegister.classList.remove('active');
  clearFeedback();
}

function showRegister() {
  registerView.classList.add('active');
  loginView.classList.remove('active');
  tabRegister.classList.add('active');
  tabLogin.classList.remove('active');
  clearFeedback();
}

function clearFeedback() {
  ['loginFeedback', 'registerFeedback'].forEach(id => {
    const el = document.getElementById(id);
    el.textContent = '';
    el.className = 'feedback';
  });
  document.querySelectorAll('input').forEach(i => i.classList.remove('error'));
}

function setFeedback(id, msg, type = 'error') {
  const el = document.getElementById(id);
  el.textContent = msg;
  el.className = 'feedback ' + type;
}

function getInitials(firstName = '', lastName = '') {
  const f = firstName.trim().charAt(0).toUpperCase();
  const l = lastName.trim().charAt(0).toUpperCase();
  if (f || l) return `${f}${l}`.trim();
  return 'IN';
}

function saveUserSession({ firstName = '', lastName = '', fullName = '', status = 'Membre actif', mode = 'member' }) {
  const computedFullName = fullName || `${firstName} ${lastName}`.trim() || 'Invité';
  const initials = mode === 'guest' ? 'IN' : getInitials(firstName, lastName);
  const payload = {
    fullName: computedFullName,
    initials,
    status,
    mode
  };
  localStorage.setItem('vulgariaUser', JSON.stringify(payload));
}

function redirectToDashboard() {
  window.location.href = '../dashboard/dashboard.html';
}

tabLogin.addEventListener('click', showLogin);
tabRegister.addEventListener('click', showRegister);
switchToReg.addEventListener('click', showRegister);
switchToLog.addEventListener('click', showLogin);

if (continueAsGuestBtn) {
  continueAsGuestBtn.addEventListener('click', () => {
    saveUserSession({
      fullName: 'Invité',
      status: 'Accès invité',
      mode: 'guest'
    });
    redirectToDashboard();
  });
}

// Login form
document.getElementById('loginForm').addEventListener('submit', e => {
  e.preventDefault();
  clearFeedback();

  const identity = document.getElementById('loginIdentity').value.trim();
  const password = document.getElementById('loginPassword').value.trim();

  if (!identity || !password) {
    if (!identity) document.getElementById('loginIdentity').classList.add('error');
    if (!password) document.getElementById('loginPassword').classList.add('error');
    setFeedback('loginFeedback', 'Veuillez remplir tous les champs.');
    return;
  }

  saveUserSession({
    fullName: identity,
    status: 'Membre actif',
    mode: 'member'
  });

  setFeedback('loginFeedback', '✓ Connexion réussie - bienvenue sur Vulgaria !', 'success');
  setTimeout(redirectToDashboard, 500);
});

// Register form
document.getElementById('registerForm').addEventListener('submit', e => {
  e.preventDefault();
  clearFeedback();

  const fields = {
    firstName: document.getElementById('firstName').value.trim(),
    lastName: document.getElementById('lastName').value.trim(),
    phone: document.getElementById('phone').value.trim(),
    email: document.getElementById('registerEmail').value.trim(),
    password: document.getElementById('registerPassword').value.trim(),
    confirm: document.getElementById('confirmPassword').value.trim(),
  };

  const empty = Object.keys(fields).filter(k => !fields[k]);
  if (empty.length) {
    empty.forEach(k => {
      const map = {
        firstName: 'firstName',
        lastName: 'lastName',
        phone: 'phone',
        email: 'registerEmail',
        password: 'registerPassword',
        confirm: 'confirmPassword'
      };
      document.getElementById(map[k]).classList.add('error');
    });
    setFeedback('registerFeedback', 'Veuillez remplir tous les champs obligatoires.');
    return;
  }

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email);
  if (!emailOk) {
    document.getElementById('registerEmail').classList.add('error');
    setFeedback('registerFeedback', 'Adresse e-mail invalide.');
    return;
  }

  const phoneOk = /^(?:(?:\+33|0033)\s?[1-9](?:[\s.-]?\d{2}){4}|0[1-9](?:[\s.-]?\d{2}){4})$/.test(fields.phone);
  if (!phoneOk) {
    document.getElementById('phone').classList.add('error');
    setFeedback('registerFeedback', 'Numéro de téléphone invalide. Exemple : +33 6 12 34 56 78');
    return;
  }

  if (!/^(?=.*\d).{8,}$/.test(fields.password)) {
    document.getElementById('registerPassword').classList.add('error');
    setFeedback('registerFeedback', 'Le mot de passe doit contenir au moins 8 caractères et un chiffre.');
    return;
  }

  if (fields.password !== fields.confirm) {
    document.getElementById('confirmPassword').classList.add('error');
    setFeedback('registerFeedback', 'Les mots de passe ne correspondent pas.');
    return;
  }

  saveUserSession({
    firstName: fields.firstName,
    lastName: fields.lastName,
    status: 'Membre actif',
    mode: 'member'
  });

  setFeedback('registerFeedback', '✓ Compte créé avec succès - bienvenue, ' + fields.firstName + ' !', 'success');
  setTimeout(redirectToDashboard, 700);
});
