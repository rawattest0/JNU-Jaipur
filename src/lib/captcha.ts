import crypto from 'crypto';

const used = new Set(); // one-time use (use Redis if you run several servers)

function sign(text: string, expires: number) {
  const secret = process.env.CAPTCHA_SECRET;
  if (!secret) throw new Error('CAPTCHA_SECRET is not set');
  return crypto.createHmac('sha256', secret).update(`${text.toLowerCase()}.${expires}`).digest('hex');
}

export function makeToken(text: string) {
  const expires = Date.now() + 5 * 60 * 1000;
  const nonce = crypto.randomBytes(8).toString('hex');
  return `${expires}.${nonce}.${sign(text + nonce, expires)}`;
}

export function checkCaptcha(answer: unknown, token: unknown) {
  const [expires, nonce, mac] = String(token).split('.');
  if (!mac || Date.now() > Number(expires) || used.has(token)) return false;
  used.add(token); // burn it, right or wrong, so it cannot be guessed repeatedly
  const good = sign(String(answer).trim() + nonce, Number(expires));
  return mac.length === good.length && crypto.timingSafeEqual(Buffer.from(mac), Buffer.from(good));
}
