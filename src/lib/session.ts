import 'server-only';
import { cookies } from 'next/headers';
import { SignJWT, jwtVerify, type JWTPayload } from 'jose';
import { redirect } from 'next/navigation';
import { getUserData } from '../db/queries';

const SECRET = new TextEncoder().encode(process.env.SESSION_SECRET);

interface ExtendedPayload extends JWTPayload {
  userId: number;
}

export async function encrypt(payload: { userId: number; expiresAt: Date }) {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(SECRET);
}

export async function decrypt(token: string | undefined = '') {
  try {
    const { payload } = await jwtVerify<ExtendedPayload>(token, SECRET, {
      algorithms: ['HS256'],
    });
    return payload;
  } catch (error) {
    console.log('Token-Prüfung fehlgeschlagen (abgelaufen oder manipuliert)');
    return null;
  }
}

export async function createSession(userId: number) {
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
  const token = await encrypt({ userId, expiresAt });

  const cookieStore = await cookies();
  cookieStore.set('session_token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    expires: expiresAt,
    sameSite: 'lax',
    path: '/',
  });
}

async function verifySession() {
  const cookieStore = await cookies();

  const token = cookieStore.get('session_token')?.value;
  const session = await decrypt(token);

  if (!session?.userId) {
    redirect('/login');
  }

  return {
    userId: session.userId,
  };
}

export async function getCurrentUser() {
  'use cache: private';
  const { userId } = await verifySession();
  if (!userId) {
    redirect('/login');
  }

  const user = await getUserData(userId);
  return user;
}

export async function deleteSession() {
  const cookieStore = await cookies();
  cookieStore.delete('session_token');
}
