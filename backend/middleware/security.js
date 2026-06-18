const ipViolations = new Map();
const loginAttempts = new Map();
const blockedIPs = new Set();

const BLOCK_THRESHOLD = 50;
const BLOCK_DURATION = 30 * 60 * 1000;
const LOGIN_MAX_ATTEMPTS = 5;
const LOGIN_LOCK_DURATION = 15 * 60 * 1000;
const CLEANUP_INTERVAL = 10 * 60 * 1000;

setInterval(() => {
  const now = Date.now();
  for (const [ip, data] of ipViolations) {
    if (now - data.first > BLOCK_DURATION) ipViolations.delete(ip);
  }
  for (const [ip, data] of loginAttempts) {
    if (now - data.last > LOGIN_LOCK_DURATION) loginAttempts.delete(ip);
  }
  for (const ip of blockedIPs) {
    const data = ipViolations.get(ip);
    if (!data || now - data.first > BLOCK_DURATION) blockedIPs.delete(ip);
  }
}, CLEANUP_INTERVAL);

function getIP(req) {
  return req.headers['x-forwarded-for']?.split(',')[0]?.trim() || req.ip || req.socket?.remoteAddress;
}

function recordViolation(ip) {
  const entry = ipViolations.get(ip) || { count: 0, first: Date.now() };
  entry.count++;
  ipViolations.set(ip, entry);
  if (entry.count >= BLOCK_THRESHOLD) {
    blockedIPs.add(ip);
    console.warn(`[SECURITY] IP blocked: ${ip} (${entry.count} violations)`);
  }
}

export function ipBlocker(req, res, next) {
  const ip = getIP(req);
  if (blockedIPs.has(ip)) {
    return res.status(429).json({ error: 'Доступ временно ограничен' });
  }
  next();
}

export function bruteForceProtection(req, res, next) {
  const ip = getIP(req);
  const entry = loginAttempts.get(ip);

  if (entry && entry.count >= LOGIN_MAX_ATTEMPTS) {
    const remaining = LOGIN_LOCK_DURATION - (Date.now() - entry.last);
    if (remaining > 0) {
      recordViolation(ip);
      return res.status(429).json({
        error: `Аккаунт заблокирован. Попробуйте через ${Math.ceil(remaining / 60000)} мин.`,
      });
    }
    loginAttempts.delete(ip);
  }
  next();
}

export function recordLoginFailure(req) {
  const ip = getIP(req);
  const entry = loginAttempts.get(ip) || { count: 0, last: Date.now() };
  entry.count++;
  entry.last = Date.now();
  loginAttempts.set(ip, entry);
  recordViolation(ip);
}

export function clearLoginAttempts(req) {
  loginAttempts.delete(getIP(req));
}

export function suspiciousPatternDetector(req, res, next) {
  const url = req.originalUrl || req.url;

  const blocked = [
    /\.\.(\/|\\)/,
    /<script/i,
    /\bselect\b.*\bfrom\b/i,
    /\bunion\b.*\bselect\b/i,
    /\bdrop\b.*\btable\b/i,
    /\bexec\b.*\bxp_/i,
    /\/etc\/passwd/,
    /\/proc\/self/,
    /\.env$/,
    /\.git\//,
    /wp-admin|wp-login|xmlrpc\.php/i,
    /phpmyadmin/i,
  ];

  if (blocked.some(re => re.test(url))) {
    recordViolation(getIP(req));
    console.warn(`[SECURITY] Suspicious request blocked: ${getIP(req)} → ${url}`);
    return res.status(403).json({ error: 'Forbidden' });
  }

  if (req.body && typeof req.body === 'object') {
    const bodyStr = JSON.stringify(req.body);
    if (/<script/i.test(bodyStr) || /javascript:/i.test(bodyStr)) {
      recordViolation(getIP(req));
      return res.status(400).json({ error: 'Недопустимые данные' });
    }
  }

  next();
}

export function securityHeaders(req, res, next) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  next();
}

export function getSecurityStats() {
  return {
    blockedIPs: blockedIPs.size,
    trackedIPs: ipViolations.size,
    loginLocks: loginAttempts.size,
  };
}
