import { createEmailVerification, verifyEmailCode, getUserByOpenId, upsertUser } from './db';
import { sendVerificationEmail as sendEmailViaSMTP } from './email';

export function generateVerificationCode(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

export async function sendVerificationEmail(email: string, code: string): Promise<boolean> {
  return await sendEmailViaSMTP(email, code);
}

export async function registerUser(email: string, name: string, password: string): Promise<{ userId: number; code: string } | null> {
  try {
    const user = await upsertUser({
      openId: `email_${email}_${Date.now()}`,
      email,
      name,
      loginMethod: 'email',
      role: 'buyer',
      isEmailVerified: false,
    } as any);

    const code = generateVerificationCode();

    const createdUser = await getUserByOpenId(`email_${email}_${Date.now()}`);
    if (!createdUser) return null;

    await createEmailVerification(createdUser.id, email, code);
    await sendVerificationEmail(email, code);

    return { userId: createdUser.id, code };
  } catch (error) {
    console.error('[AUTH] Registration failed:', error);
    return null;
  }
}

export async function verifyUserEmail(userId: number, code: string): Promise<boolean> {
  return await verifyEmailCode(userId, code);
}

export async function updateUserRole(userId: number, role: 'buyer' | 'seller'): Promise<boolean> {
  try {
    const user = await getUserByOpenId(`user_${userId}`);
    if (!user) return false;

    await upsertUser({
      ...user,
      role,
    } as any);

    return true;
  } catch (error) {
    console.error('[AUTH] Failed to update user role:', error);
    return false;
  }
}
