import crypto from 'crypto';

export class TotpAuthenticator {
  private static base32Chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';

  public static generateSecret(length: number = 32): string {
    const randomBytes = crypto.randomBytes(length);
    let secret = '';
    for (let i = 0; i < length; i++) {
      secret += this.base32Chars[randomBytes[i] % 32];
    }
    return secret;
  }

  public static generateOtpUri(secret: string, accountName: string, issuer: string = 'OmniScale SaaS'): string {
    return `otpauth://totp/${encodeURIComponent(issuer)}:${encodeURIComponent(accountName)}?secret=${secret}&issuer=${encodeURIComponent(issuer)}&algorithm=SHA1&digits=6&period=30`;
  }

  public static verifyCode(secret: string, code: string, window: number = 1): boolean {
    const currentEpoch = Math.floor(Date.now() / 1000 / 30);
    for (let i = -window; i <= window; i++) {
      const generated = this.generateCode(secret, currentEpoch + i);
      if (generated === code) {
        return true;
      }
    }
    return false;
  }

  private static generateCode(secret: string, timeStep: number): string {
    const timeBuffer = Buffer.alloc(8);
    timeBuffer.writeBigInt64BE(BigInt(timeStep));

    const key = this.base32Decode(secret);
    const hmac = crypto.createHmac('sha1', key);
    hmac.update(timeBuffer);
    const digest = hmac.digest();

    const offset = digest[digest.length - 1] & 0x0f;
    const binary = ((digest[offset] & 0x7f) << 24) |
                   ((digest[offset + 1] & 0xff) << 16) |
                   ((digest[offset + 2] & 0xff) << 8) |
                   (digest[offset + 3] & 0xff);

    const otp = binary % 1000000;
    return otp.toString().padStart(6, '0');
  }

  private static base32Decode(base32: string): Buffer {
    let bits = 0;
    let value = 0;
    let index = 0;
    const output = Buffer.alloc(Math.ceil((base32.length * 5) / 8));

    for (let i = 0; i < base32.length; i++) {
      const val = this.base32Chars.indexOf(base32[i].toUpperCase());
      if (val === -1) continue;
      value = (value << 5) | val;
      bits += 5;
      if (bits >= 8) {
        output[index++] = (value >>> (bits - 8)) & 255;
        bits -= 8;
      }
    }
    return output.slice(0, index);
  }
}
