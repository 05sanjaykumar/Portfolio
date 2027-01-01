import { createHash, createPrivateKey, createPublicKey, randomBytes, sign, verify } from "node:crypto";
import config from "./admin-key.json";

const { account, publicKey } = config;

export const lifetime = 30 * 60;
const key = { kty: "OKP", crv: "Ed25519", x: publicKey };
const verifier = createPublicKey({ key, format: "jwk" });
const domain = "triplecad.admin.session.v1:";

function isAdmin(email: string) {
  return createHash("sha256").update(publicKey + ":" + email).digest("hex") === account;
}

// The generated password is an Ed25519 seed, never a human-chosen phrase.
// Only the public key ships. Each sign-in authorizes one short-lived session.
export function login(address: string, password: string) {
  const email = address.trim().toLowerCase();
  if (!/^[\w-]{43}$/.test(password) ||
      Buffer.from(password, "base64url").toString("base64url") !== password) return;
  const signer = createPrivateKey({ key: { ...key, d: password }, format: "jwk" });
  const data = { email, issued: Math.floor(Date.now() / 1000), nonce: randomBytes(16).toString("hex") };
  const body = Buffer.from(JSON.stringify(data)).toString("base64url");
  const signature = sign(null, Buffer.from(domain + body), signer);
  const token = body + "." + signature.toString("base64url");
  if (session(token)) return token;
}

export function session(token?: string): { email: string; issued: number } | undefined {
  if (!token || token.length > 1024 || !/^[\w-]+\.[\w-]{86}$/.test(token)) return;
  const [body, sig] = token.split(".");
  const bytes = Buffer.from(sig, "base64url");
  if (bytes.toString("base64url") !== sig || !verify(null, Buffer.from(domain + body), verifier, bytes)) return;
  try {
    const { email, issued } = JSON.parse(Buffer.from(body, "base64url").toString());
    const now = Math.floor(Date.now() / 1000);
    if (typeof email === "string" && isAdmin(email) && Number.isSafeInteger(issued) &&
        issued <= now && now < issued + lifetime) return { email, issued };
  } catch {
    return;
  }
}
