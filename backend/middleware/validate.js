import validator from 'validator';

/**
 * Middleware de validation pour l'inscription utilisateur.
 * Vérifie email valide et mot de passe d'au moins 8 caractères avec 1 chiffre.
 */
export const validateRegister = (req, res, next) => {
  const { email, password } = req.body || {};

  if (!email || !password) {
    return res.status(400).json({ error: 'Email et mot de passe requis' });
  }

  if (!validator.isEmail(email)) {
    return res.status(400).json({ error: 'Adresse email invalide' });
  }

  if (password.length < 8 || !/\d/.test(password)) {
    return res.status(400).json({
      error: 'Le mot de passe doit contenir au moins 8 caractères et un chiffre',
    });
  }

  next();
};

export const validateLogin = (req, res, next) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ error: 'Email et mot de passe requis' });
  }
  next();
};
