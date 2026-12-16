/* ============================================================
   BRAMANA — Cifrado local (Web Crypto API, AES-GCM)
   Clave derivada del PIN mediante PBKDF2. Nunca sale del dispositivo.
   ============================================================ */

const ALG = 'AES-GCM';
const ITERATIONS = 100000;
const KEY_USAGES = ['encrypt', 'decrypt'];

async function deriveKey(pin, salt) {
  const keyMaterial = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(pin),
    'PBKDF2',
    false,
    ['deriveKey']
  );
  return crypto.subtle.deriveKey(
    {
      name: 'PBKDF2',
      salt,
      iterations: ITERATIONS,
      hash: 'SHA-256'
    },
    keyMaterial,
    { name: ALG, length: 256 },
    false,
    KEY_USAGES
  );
}

function getRandomSalt() {
  return crypto.getRandomValues(new Uint8Array(16));
}

export const cryptoService = {
  async encrypt(plaintext, pin) {
    const salt = getRandomSalt();
    const key = await deriveKey(pin, salt);
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const encoded = new TextEncoder().encode(plaintext);
    const ciphertext = await crypto.subtle.encrypt(
      { name: ALG, iv, tagLength: 128 },
      key,
      encoded
    );
    const combined = new Uint8Array(salt.length + iv.length + ciphertext.byteLength);
    combined.set(salt, 0);
    combined.set(iv, salt.length);
    combined.set(new Uint8Array(ciphertext), salt.length + iv.length);
    return btoa(String.fromCharCode(...combined));
  },

  async decrypt(ciphertextB64, pin) {
    const combined = new Uint8Array(
      atob(ciphertextB64).split('').map((c) => c.charCodeAt(0))
    );
    const salt = combined.slice(0, 16);
    const iv = combined.slice(16, 28);
    const ciphertext = combined.slice(28);
    const key = await deriveKey(pin, salt);
    const decrypted = await crypto.subtle.decrypt(
      { name: ALG, iv, tagLength: 128 },
      key,
      ciphertext
    );
    return new TextDecoder().decode(decrypted);
  },

  async hashPIN(pin) {
    const salt = getRandomSalt();
    const key = await deriveKey(pin, salt);
    const raw = await crypto.subtle.exportKey('raw', key);
    const hash = Array.from(new Uint8Array(raw))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
    return { hash, salt: btoa(String.fromCharCode(...salt)) };
  },

  async verifyHashPIN(pin, storedHash, storedSaltB64) {
    const salt = new Uint8Array(
      atob(storedSaltB64).split('').map((c) => c.charCodeAt(0))
    );
    const key = await deriveKey(pin, salt);
    const raw = await crypto.subtle.exportKey('raw', key);
    const hash = Array.from(new Uint8Array(raw))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
    return hash === storedHash;
  }
};