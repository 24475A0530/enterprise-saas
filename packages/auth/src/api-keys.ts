import crypto from 'crypto';

export function generateApiKey(prefix: string = 'omni_live'): { apiKey: string; keyPrefix: string; keyHash: string } {
  const rawRandom = crypto.randomBytes(24).toString('hex');
  const apiKey = `${prefix}_${rawRandom}`;
  const keyPrefix = apiKey.substring(0, 14);
  const keyHash = crypto.createHash('sha256').update(apiKey).digest('hex');

  return { apiKey, keyPrefix, keyHash };
}

export function hashApiKey(apiKey: string): string {
  return crypto.createHash('sha256').update(apiKey).digest('hex');
}
