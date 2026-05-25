/**
 * VULGARIA — API.JS
 * Client API centralisé pour la communication avec le backend.
 * Gestion automatique du JWT + fallback localStorage si le backend est offline.
 */

'use strict';

(function() {
  // ── Configuration ──
  // Si le frontend est servi par le backend Node, on tape la même origine.
  // Sinon (file:// ou dev server), on retombe sur http://localhost:3000.
  const isLocalDev = location.protocol === 'file:' || location.hostname === 'localhost' && location.port !== '3000';
  const API_BASE = location.protocol === 'file:'
    ? 'http://localhost:3000/api'
    : (location.origin + '/api');

  const TOKEN_KEY = 'vulgariaToken';

  // ── Helpers token ──
  function getToken() {
    try { return localStorage.getItem(TOKEN_KEY); } catch { return null; }
  }
  function setToken(t) {
    try { if (t) localStorage.setItem(TOKEN_KEY, t); } catch {}
  }
  function clearToken() {
    try { localStorage.removeItem(TOKEN_KEY); } catch {}
  }

  // ── Wrapper fetch ──
  async function request(path, { method = 'GET', body = null, auth = false, timeout = 120000 } = {}) {
    const headers = { 'Content-Type': 'application/json' };
    if (auth) {
      const t = getToken();
      if (t) headers['Authorization'] = `Bearer ${t}`;
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeout);

    try {
      const res = await fetch(API_BASE + path, {
        method,
        headers,
        body: body ? JSON.stringify(body) : undefined,
        signal: controller.signal,
      });
      clearTimeout(timer);

      let data = null;
      const text = await res.text();
      if (text) {
        try { data = JSON.parse(text); } catch { data = { raw: text }; }
      }

      if (!res.ok) {
        const err = new Error(data?.error || `HTTP ${res.status}`);
        err.status = res.status;
        err.data = data;
        err.errorKey = data?.errorKey;
        throw err;
      }
      return data;
    } catch (err) {
      clearTimeout(timer);
      if (err.name === 'AbortError') {
        const e = new Error('Délai dépassé');
        e.code = 'timeout';
        throw e;
      }
      if (err instanceof TypeError) {
        // erreur réseau (fetch failed)
        const e = new Error('Backend injoignable');
        e.code = 'offline';
        throw e;
      }
      throw err;
    }
  }

  // ── Healthcheck ──
  async function health() {
    try {
      const r = await request('/health', { timeout: 3000 });
      return r && r.status === 'ok';
    } catch {
      return false;
    }
  }

  // ── AUTH ──
  async function register({ email, password, firstName, lastName, phone }) {
    const data = await request('/users/register', {
      method: 'POST',
      body: { email, password, firstName, lastName, phone },
    });
    if (data?.token) setToken(data.token);
    return data;
  }

  async function login(email, password) {
    const data = await request('/users/login', {
      method: 'POST',
      body: { email, password },
    });
    if (data?.token) setToken(data.token);
    return data;
  }

  function logout() {
    clearToken();
  }

  // ── CHATBOT ──
// ── CHATBOT ──
async function ask(message, history = []) {
  try {
    const data = await request('/chatbot', {
      method: 'POST',
      body: {
        message,
        history
      },
      timeout: 120000
    });

    return data;

  } catch (err) {
    console.error('[API CHATBOT ERROR]', err);

    return {
      response: 'Erreur backend chatbot',
      error: true
    };
  }
}

  // ── ARTICLES ──
  async function getArticles() {
    return await request('/articles', { method: 'GET' });
  }

  async function getArticle(id) {
    return await request('/articles/' + encodeURIComponent(id), { method: 'GET' });
  }

  // ── COMMENTS ──
  async function getComments(articleId) {
    return await request('/comments/' + encodeURIComponent(articleId));
  }
  async function postComment({ articleId, content }) {
    return await request('/comments', {
      method: 'POST',
      body: { article_id: articleId, content },
      auth: true,
    });
  }

  // ── Export ──
 window.VulgariaAPI = {
  BASE: API_BASE,
  health,
  register,
  login,
  logout,
  ask,
  getArticles,
  getArticle,
  getComments,
  postComment,
  getToken,
  setToken,
  clearToken,
};
})();
