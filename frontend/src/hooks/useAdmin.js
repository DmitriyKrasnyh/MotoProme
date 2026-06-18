import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const TOKEN_KEY = 'mp_admin_token';

export function useAdminAuth() {
  const navigate = useNavigate();

  useEffect(() => {
    if (!localStorage.getItem(TOKEN_KEY)) navigate('/admin/login', { replace: true });
  }, [navigate]);
}

export function adminLogout(navigate) {
  localStorage.removeItem(TOKEN_KEY);
  navigate('/admin/login', { replace: true });
}

export function saveToken(token) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function isLoggedIn() {
  return Boolean(localStorage.getItem(TOKEN_KEY));
}
