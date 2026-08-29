// Enterprise AES-256-GCM Field-Level Encryption & Key Derivation Service
import crypto from 'crypto';

export class FieldEncryptionService {
  private static ALGORITHM = 'aes-256-gcm';
  private static IV_LENGTH = 16;
  private static TAG_LENGTH = 16;

  public static encrypt(plainText: string, secretKeyHex: string): string {
    const key = Buffer.from(secretKeyHex.padEnd(64, '0').slice(0, 64), 'hex');
    const iv = crypto.randomBytes(this.IV_LENGTH);
    const cipher = crypto.createCipheriv(this.ALGORITHM, key, iv);

    let encrypted = cipher.update(plainText, 'utf8', 'hex');
    encrypted += cipher.final('hex');
    const authTag = cipher.getAuthTag().toString('hex');

    return `${iv.toString('hex')}:${authTag}:${encrypted}`;
  }

  public static decrypt(cipherPayload: string, secretKeyHex: string): string {
    const parts = cipherPayload.split(':');
    if (parts.length !== 3) throw new Error('Malformed encrypted payload string format');

    const [ivHex, tagHex, encryptedHex] = parts;
    const key = Buffer.from(secretKeyHex.padEnd(64, '0').slice(0, 64), 'hex');
    const iv = Buffer.from(ivHex, 'hex');
    const authTag = Buffer.from(tagHex, 'hex');

    const decipher = crypto.createDecipheriv(this.ALGORITHM, key, iv);
    decipher.setAuthTag(authTag);

    let decrypted = decipher.update(encryptedHex, 'hex', 'utf8');
    decrypted += decipher.final('utf8');
    return decrypted;
  }
}
