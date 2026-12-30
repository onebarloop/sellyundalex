'use server';

import { updateTag } from 'next/cache';
import { db } from '../db/db';
import { users } from '../db/schema';
import { getCurrentUser } from '../lib/session';
import bcrypt from 'bcryptjs';
import { eq } from 'drizzle-orm';

export async function setPassword(
  prevState: { error: string } | { success: string } | undefined,
  formData: FormData,
) {
  const { id } = await getCurrentUser();

  const passwordPlain = String(formData.get('password'));
  const controlPassword = String(formData.get('confirm'));

  if (passwordPlain !== controlPassword) {
    return { error: 'Passwörter müssen übereinstimmen' };
  }

  const hashedPassword = await bcrypt.hash(passwordPlain, 12);

  await db
    .update(users)
    .set({ passwordHash: hashedPassword })
    .where(eq(users.id, id));

  return { success: 'Passwort geändert' };
}

export async function setPreferences(
  prevState: { error: string } | { success: string } | undefined,
  formData: FormData,
) {
  const { id } = await getCurrentUser();
  const newColor = String(formData.get('color'));

  await db.update(users).set({ color: newColor }).where(eq(users.id, id));
  updateTag('users');
  return { success: 'Einstellungen geändert' };
}
