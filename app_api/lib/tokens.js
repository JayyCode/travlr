const crypto = require('crypto');

const secret = process.env.JWT_SECRET || 'travlr-dev-secret-change-me';
const defaultLifetimeSeconds = 60 * 60 * 24;

const encode = value => Buffer.from(JSON.stringify(value)).toString('base64url');

const decode = value => JSON.parse(Buffer.from(value, 'base64url').toString('utf8'));

const sign = value => crypto.createHmac('sha256', secret).update(value).digest('base64url');

const createToken = payload => {
  const header = { alg: 'HS256', typ: 'JWT' };
  const now = Math.floor(Date.now() / 1000);
  const body = {
    ...payload,
    iat: now,
    exp: now + defaultLifetimeSeconds
  };

  const encodedHeader = encode(header);
  const encodedBody = encode(body);
  const signature = sign(`${encodedHeader}.${encodedBody}`);

  return `${encodedHeader}.${encodedBody}.${signature}`;
};

const verifyToken = token => {
  const [encodedHeader, encodedBody, signature] = token.split('.');

  if (!encodedHeader || !encodedBody || !signature) {
    throw new Error('Malformed token');
  }

  const expectedSignature = sign(`${encodedHeader}.${encodedBody}`);
  if (signature !== expectedSignature) {
    throw new Error('Invalid token signature');
  }

  const payload = decode(encodedBody);
  const now = Math.floor(Date.now() / 1000);

  if (!payload.exp || payload.exp < now) {
    throw new Error('Token expired');
  }

  return payload;
};

module.exports = {
  createToken,
  verifyToken
};
