const BASE_URL = import.meta.env.VITE_API_URL || '/api';

async function request(path, options) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error || `Ошибка запроса: ${res.status}`);
  }
  return res.json();
}

export const fetchBikes = () => request('/bikes');

export const fetchBike = id => request(`/bikes/${id}`);

export const fetchReviews = bikeId =>
  request(bikeId ? `/reviews?bikeId=${bikeId}` : '/reviews');

export const submitApplication = data =>
  request('/applications', { method: 'POST', body: JSON.stringify(data) });

export const subscribeStockAlert = (email, bikeId) =>
  request('/stock-alerts', { method: 'POST', body: JSON.stringify({ email, bikeId }) });

export const fetchArticles = () => request('/articles');
export const fetchArticle = (slug) => request(`/articles/${slug}`);
