import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { fetchBikes, fetchReviews } from '../api/client.js';

export const PRICE_MAX = 3000000;

const AppContext = createContext(null);

const ENGINE_RANGES = {
  '0-400': [0, 400],
  '401-700': [401, 700],
  '701-1000': [701, 1000],
  '1001+': [1001, Infinity]
};

const POWER_RANGES = {
  '0-50': [0, 50],
  '51-100': [51, 100],
  '101-150': [101, 150],
  '151+': [151, Infinity]
};

function getInitialFilters() {
  const p = new URLSearchParams(window.location.search);
  return {
    cat: p.get('cat') || 'all',
    search: p.get('q') || '',
    sort: p.get('sort') || 'popular',
    minPrice: p.has('minPrice') ? Number(p.get('minPrice')) : 0,
    maxPrice: p.has('maxPrice') ? Number(p.get('maxPrice')) : PRICE_MAX,
    engine: p.get('engine') || 'all',
    power: p.get('power') || 'all',
  };
}

function syncFiltersToURL(f) {
  if (window.location.pathname !== '/') return;
  const p = new URLSearchParams();
  if (f.cat !== 'all') p.set('cat', f.cat);
  if (f.sort !== 'popular') p.set('sort', f.sort);
  if (f.search) p.set('q', f.search);
  if (f.minPrice > 0) p.set('minPrice', String(f.minPrice));
  if (f.maxPrice < PRICE_MAX) p.set('maxPrice', String(f.maxPrice));
  if (f.engine !== 'all') p.set('engine', f.engine);
  if (f.power !== 'all') p.set('power', f.power);
  const qs = p.toString();
  window.history.replaceState(null, '', qs ? `/?${qs}` : '/');
}

export function AppProvider({ children }) {
  const [bikes, setBikes] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [filters, setFilters] = useState(getInitialFilters);
  const skipFirstSync = useRef(true);

  const [favoriteIds, setFavoriteIds] = useState(() => {
    try { return JSON.parse(localStorage.getItem('mp_favorites') || '[]'); } catch { return []; }
  });
  const [compareIds, setCompareIds] = useState([]);
  const [detailBikeId, setDetailBikeId] = useState(null);
  const [compareModalOpen, setCompareModalOpen] = useState(false);
  const [appModal, setAppModal] = useState({ open: false, bikeId: null });

  useEffect(() => {
    Promise.all([fetchBikes(), fetchReviews()])
      .then(([bikesData, reviewsData]) => {
        setBikes(bikesData);
        setReviews(reviewsData);
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (skipFirstSync.current) { skipFirstSync.current = false; return; }
    syncFiltersToURL(filters);
  }, [filters]);

  function updateFilter(key, value) {
    setFilters(f => ({ ...f, [key]: value }));
  }

  const filteredBikes = useMemo(() => {
    return bikes.filter(b => {
      if (filters.cat === 'favorites' && !favoriteIds.includes(b.id)) return false;
      if (filters.cat !== 'all' && filters.cat !== 'favorites' && b.cat !== filters.cat) return false;
      if (filters.search && !`${b.brand} ${b.name}`.toLowerCase().includes(filters.search)) return false;
      if (b.price < filters.minPrice || b.price > filters.maxPrice) return false;
      if (filters.engine !== 'all') {
        const [lo, hi] = ENGINE_RANGES[filters.engine];
        if (b.cc < lo || b.cc > hi) return false;
      }
      if (filters.power !== 'all') {
        const [lo, hi] = POWER_RANGES[filters.power];
        if (b.hp < lo || b.hp > hi) return false;
      }
      return true;
    }).sort((a, b) => {
      switch (filters.sort) {
        case 'price-asc': return a.price - b.price;
        case 'price-desc': return b.price - a.price;
        case 'new': return b.year - a.year || b.id - a.id;
        case 'power': return b.hp - a.hp;
        default: return b.pop - a.pop;
      }
    });
  }, [bikes, filters, favoriteIds]);

  function toggleFavorite(id) {
    setFavoriteIds(prev => {
      const next = prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id];
      localStorage.setItem('mp_favorites', JSON.stringify(next));
      return next;
    });
  }

  function toggleCompare(id) {
    setCompareIds(ids => {
      if (ids.includes(id)) return ids.filter(x => x !== id);
      if (ids.length >= 3) {
        alert('Можно сравнить не более 3 мотоциклов');
        return ids;
      }
      return [...ids, id];
    });
  }

  function clearCompare() {
    setCompareIds([]);
  }

  function openDetail(id) {
    setDetailBikeId(id);
  }

  function closeDetail() {
    setDetailBikeId(null);
  }

  function openCompareModal() {
    if (compareIds.length < 2) {
      alert('Добавьте хотя бы 2 мотоцикла');
      return;
    }
    setCompareModalOpen(true);
  }

  function closeCompareModal() {
    setCompareModalOpen(false);
  }

  function openApp(bikeId = null) {
    setAppModal({ open: true, bikeId });
  }

  function closeApp() {
    setAppModal({ open: false, bikeId: null });
  }

  const value = {
    bikes, reviews, loading, error,
    filters, updateFilter,
    filteredBikes,
    favoriteIds, toggleFavorite,
    compareIds, toggleCompare, clearCompare,
    detailBikeId, openDetail, closeDetail,
    compareModalOpen, openCompareModal, closeCompareModal,
    appModal, openApp, closeApp
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
