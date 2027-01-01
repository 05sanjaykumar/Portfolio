// From my-app run: node scripts/rotate-admin.mjs YOUR_EMAIL
// Use a private terminal. Save the new password, then deploy admin-key.json.
import { generateKeyPairSync, createHash } from "node:crypto";
import { writeFileSync } from "node:fs";

const email = process.argv[2]?.trim().toLowerCase();
if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
  throw new Error("Provide the admin email address.");
}
const { privateKey, publicKey } = generateKeyPairSync("ed25519");
const { x } = publicKey.export({format:"jwk"});
const account = createHash("sha256").update(x + ":" + email).digest("hex");
writeFileSync(new URL("../app/admin/admin-key.json", import.meta.url),
  JSON.stringify({ publicKey: x, account }, null, 2) + "\n");
console.log(privateKey.export({format:"jwk"}).d);
