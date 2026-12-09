// Which UI the public sees, and the lock for the owner's UI switch.
//
// LIVE_UI: which design every visitor gets.
//   'neon'  = the current dark design (purple glow, aurora)      — same as 'classic'
//   'paper' = the editorial redesign (warm paper, serif headings) — same as 'new'
//   It can also be overridden without touching code by a Vercel environment variable LIVE_UI
//   (Project → Settings → Environment Variables), followed by a redeploy.
//
// OWNER_KEY_SHA256: SHA-256 (hex) of the owner key. Only the hash lives in the repo; the key itself
//   is kept privately by the owner. A long random key cannot be recovered from its hash.
//   To rotate: generate a new key, put its SHA-256 here, deploy. Old unlocks stop working at once.
//
// QUICK_LINKS: the small "Quick links" box at the bottom of every page, until the owner saves a
//   list in Dev Mode (after that the saved list is used, even an empty one). https:// only.
export const LIVE_UI = 'neon';
export const QUICK_LINKS = [
  { label: 'Secret Santa', url: 'https://secret-santa-rho-ivory.vercel.app/' },
];
export const OWNER_KEY_SHA256 = 'e2c588436179aaa5604b816c3ecc3e00fc2ca5d1d4d7fdec62fed3f879e8a00a';
