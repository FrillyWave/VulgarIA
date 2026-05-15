const $id = (id) => document.getElementById(id);

// Image chargée depuis assets/
const heroImg = $id('heroImg');
if (heroImg) heroImg.src = '../../assets/Authentification.png';

// Tab / view switching
const tabLogin = $id('tabLogin');
const tabRegister = $id('tabRegister');
const loginView = $id('loginView');
const registerView = $id('registerView');
const switchToReg = $id('switchToRegister');
const switchToLog = $id('switchToLogin');
const continueAsGuestBtn = $id('continueAsGuest');
const loginForm = $id('loginForm');
const registerForm = $id('registerForm');

const REGISTER_FIELD_MAP = {
  firstName: 'firstName',
  lastName: 'lastName',
  phone: 'phone',
  email: 'registerEmail',
  password: 'registerPassword',
  confirm: 'confirmPassword'
};

function clearFeedback() {
  ['loginFeedback', 'registerFeedback'].forEach((id) => {
    const el = $id(id);
    if (!el) return;
    el.textContent = '';
    el.className = 'feedback';
  });
  document.querySelectorAll('input').forEach((input) => input.classList.remove('error'));
}

function setFeedback(id, msg, type = 'error') {
  const el = $id(id);
  if (!el) return;
  el.textContent = msg;
  el.className = `feedback ${type}`;
}

function markFieldError(id) {
  const el = $id(id);
  if (el) el.classList.add('error');
}

function showLogin() {
  if (!loginView || !registerView || !tabLogin || !tabRegister) return;
  loginView.classList.add('active');
  registerView.classList.remove('active');
  tabLogin.classList.add('active');
  tabRegister.classList.remove('active');
  clearFeedback();
}

function showRegister() {
  if (!loginView || !registerView || !tabLogin || !tabRegister) return;
  registerView.classList.add('active');
  loginView.classList.remove('active');
  tabRegister.classList.add('active');
  tabLogin.classList.remove('active');
  clearFeedback();
}

function getInitials(firstName = '', lastName = '') {
  const f = firstName.trim().charAt(0).toUpperCase();
  const l = lastName.trim().charAt(0).toUpperCase();
  return (f || l) ? `${f}${l}`.trim() : 'IN';
}

function saveUserSession({ firstName = '', lastName = '', fullName = '', status = 'Membre actif', mode = 'member' }) {
  const computedFullName = fullName || `${firstName} ${lastName}`.trim() || 'Invité';
  const initials = mode === 'guest' ? 'IN' : getInitials(firstName, lastName);
  localStorage.setItem('vulgariaUser', JSON.stringify({
    fullName: computedFullName,
    initials,
    status,
    mode
  }));
}

function redirectToDashboard() {
  window.location.href = '../dashboard/dashboard.html';
}

function validateLogin(identity, password) {
  if (identity && password) return { valid: true };
  if (!identity) markFieldError('loginIdentity');
  if (!password) markFieldError('loginPassword');
  return { valid: false, message: 'Veuillez remplir tous les champs.' };
}

function validateRegister(fields) {
  const empty = Object.keys(fields).filter((key) => !fields[key]);
  if (empty.length) {
    empty.forEach((key) => markFieldError(REGISTER_FIELD_MAP[key]));
    return { valid: false, message: 'Veuillez remplir tous les champs obligatoires.' };
  }

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email);
  if (!emailOk) {
    markFieldError('registerEmail');
    return { valid: false, message: 'Adresse e-mail invalide.' };
  }

  const phoneOk = /^(?:(?:\+33|0033)\s?[1-9](?:[\s.-]?\d{2}){4}|0[1-9](?:[\s.-]?\d{2}){4})$/.test(fields.phone);
  if (!phoneOk) {
    markFieldError('phone');
    return { valid: false, message: 'Numéro de téléphone invalide. Exemple : +33 6 12 34 56 78' };
  }

  if (!/^(?=.*\d).{8,}$/.test(fields.password)) {
    markFieldError('registerPassword');
    return { valid: false, message: 'Le mot de passe doit contenir au moins 8 caractères et un chiffre.' };
  }

  if (fields.password !== fields.confirm) {
    markFieldError('confirmPassword');
    return { valid: false, message: 'Les mots de passe ne correspondent pas.' };
  }

  return { valid: true };
}

if (tabLogin) tabLogin.addEventListener('click', showLogin);
if (tabRegister) tabRegister.addEventListener('click', showRegister);
if (switchToReg) switchToReg.addEventListener('click', showRegister);
if (switchToLog) switchToLog.addEventListener('click', showLogin);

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

if (loginForm) {
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    clearFeedback();

    const identity = ($id('loginIdentity')?.value || '').trim();
    const password = ($id('loginPassword')?.value || '').trim();

    const validation = validateLogin(identity, password);
    if (!validation.valid) {
      setFeedback('loginFeedback', validation.message);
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
}

if (registerForm) {
  registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    clearFeedback();

    const fields = {
      firstName: ($id('firstName')?.value || '').trim(),
      lastName: ($id('lastName')?.value || '').trim(),
      phone: ($id('phone')?.value || '').trim(),
      email: ($id('registerEmail')?.value || '').trim(),
      password: ($id('registerPassword')?.value || '').trim(),
      confirm: ($id('confirmPassword')?.value || '').trim(),
    };

    const validation = validateRegister(fields);
    if (!validation.valid) {
      setFeedback('registerFeedback', validation.message);
      return;
    }

    saveUserSession({
      firstName: fields.firstName,
      lastName: fields.lastName,
      status: 'Membre actif',
      mode: 'member'
    });

    setFeedback('registerFeedback', `✓ Compte créé avec succès - bienvenue, ${fields.firstName} !`, 'success');
    setTimeout(redirectToDashboard, 700);
  });
}
