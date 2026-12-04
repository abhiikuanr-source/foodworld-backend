// api/rateLimiter.js - Anti-DDOS & Brute-Force Shield
const requestMap = new Map();

module.exports = function checkRateLimit(req, limit = 25, windowMs = 60000) {
  const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'anonymous';
  const now = Date.now();
  const clientData = requestMap.get(ip) || { count: 0, startTime: now };

  if (now - clientData.startTime > windowMs) {
    clientData.count = 1;
    clientData.startTime = now;
    requestMap.set(ip, clientData);
    return true;
  }

  clientData.count++;
  requestMap.set(ip, clientData);
  return clientData.count <= limit;
};
