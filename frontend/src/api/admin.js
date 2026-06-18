const BASE = (import.meta.env.VITE_API_URL ?? 'http://localhost:4000') + '/api';

function token() { return localStorage.getItem('mp_admin_token'); }

function authHeaders() {
  return { 'Content-Type': 'application/json', Authorization: `Bearer ${token()}` };
}

async function req(path, opts = {}) {
  const r = await fetch(BASE + path, { headers: authHeaders(), ...opts });
  const data = await r.json().catch(() => ({ error: 'Ошибка сервера' }));
  if (!r.ok) throw new Error(data.error ?? 'Ошибка');
  return data;
}

export async function adminLogin(email, password) {
  const r = await fetch(BASE + '/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  const data = await r.json().catch(() => ({ error: 'Ошибка сервера' }));
  if (!r.ok) throw new Error(data.error ?? 'Ошибка входа');
  return data;
}

export const getApplications = (params = {}) => {
  const q = new URLSearchParams(params).toString();
  return req(`/admin/applications${q ? '?' + q : ''}`);
};
export const updateAppStatus = (id, status) =>
  req(`/admin/applications/${id}`, { method: 'PATCH', body: JSON.stringify({ status }) });

export const getAdminBikes = () => req('/admin/bikes');
export const createBike    = (data) => req('/admin/bikes', { method: 'POST', body: JSON.stringify(data) });
export const updateBike    = (id, data) => req(`/admin/bikes/${id}`, { method: 'PUT', body: JSON.stringify(data) });
export const updateStock   = (id, stock) =>
  req(`/admin/bikes/${id}/stock`, { method: 'PATCH', body: JSON.stringify({ stock }) });
export const deleteBike    = (id) => req(`/admin/bikes/${id}`, { method: 'DELETE' });

export const getAdminReviews  = () => req('/admin/reviews');
export const updateReview     = (id, approved) =>
  req(`/admin/reviews/${id}`, { method: 'PATCH', body: JSON.stringify({ approved }) });
export const deleteReview     = (id) => req(`/admin/reviews/${id}`, { method: 'DELETE' });

export const getAdminArticles = () => req('/admin/articles');
export const createArticle = (data) => req('/admin/articles', { method: 'POST', body: JSON.stringify(data) });
export const updateArticle = (id, data) => req(`/admin/articles/${id}`, { method: 'PUT', body: JSON.stringify(data) });
export const deleteArticle = (id) => req(`/admin/articles/${id}`, { method: 'DELETE' });

export async function uploadImages(files) {
  const form = new FormData();
  for (const f of files) form.append('images', f);
  const r = await fetch(BASE + '/admin/upload', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token()}` },
    body: form,
  });
  const data = await r.json().catch(() => ({ error: 'Ошибка сервера' }));
  if (!r.ok) throw new Error(data.error ?? 'Ошибка загрузки');
  return data.urls;
}
