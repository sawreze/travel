// 회원 기능(브라우저 전용). 계정은 이 브라우저의 localStorage에 저장되고, 비밀번호는 PBKDF2로 해시합니다.
// 서버가 없으므로 다른 기기에서 로그인하거나 보안이 필요한 공개 서비스에는 쓰면 안 됩니다.
const USERS = 'travel-planner:users';
const SESSION = 'travel-planner:session';
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const enc = new TextEncoder();

export class AuthError extends Error {
  constructor(code) {
    super(code);
    this.code = code;
  }
}

const toHex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const normEmail = (e) => String(e ?? '').trim().toLowerCase();

async function hash(password, salt) {
  const key = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode(salt), iterations: 120000 },
    key,
    256,
  );
  return toHex(bits);
}

function readUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS)) ?? [];
  } catch {
    return [];
  }
}

function startSession(user) {
  const session = { id: user.id, name: user.name, email: user.email };
  localStorage.setItem(SESSION, JSON.stringify(session));
  return session;
}

// 현재 로그인한 사용자({id, name, email}) 또는 null
export function currentUser() {
  try {
    return JSON.parse(localStorage.getItem(SESSION));
  } catch {
    return null;
  }
}

export async function signUp({ name, email, password }) {
  const n = String(name ?? '').trim();
  const e = normEmail(email);
  if (!n || n.length > 20) throw new AuthError('name');
  if (!EMAIL.test(e)) throw new AuthError('email');
  if (String(password ?? '').length < 8) throw new AuthError('password');
  const users = readUsers();
  if (users.some((u) => u.email === e)) throw new AuthError('taken');
  const salt = toHex(crypto.getRandomValues(new Uint8Array(16)));
  const user = { id: uid(), name: n, email: e, salt, hash: await hash(password, salt) };
  localStorage.setItem(USERS, JSON.stringify([...users, user]));
  return startSession(user);
}

export async function signIn({ email, password }) {
  const e = normEmail(email);
  const user = readUsers().find((u) => u.email === e);
  // 이메일이 없는 경우와 비밀번호가 틀린 경우를 같은 메시지로 처리합니다.
  if (!user || (await hash(String(password ?? ''), user.salt)) !== user.hash) throw new AuthError('login');
  return startSession(user);
}

export function signOut() {
  localStorage.removeItem(SESSION);
}
