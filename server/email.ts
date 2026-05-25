import nodemailer from 'nodemailer';
import { ENV } from './_core/env';

let transporter: nodemailer.Transporter | null = null;

export async function initEmailService() {
  if (transporter) return transporter;

  transporter = nodemailer.createTransport({
    host: ENV.smtpHost,
    port: parseInt(ENV.smtpPort || '587'),
    secure: false,
    auth: {
      user: ENV.smtpUser,
      pass: ENV.smtpPass,
    },
  });

  // Verify connection
  try {
    await transporter.verify();
    console.log('[Email] SMTP connection verified');
  } catch (error) {
    console.error('[Email] SMTP connection failed:', error);
    transporter = null;
  }

  return transporter;
}

export async function sendVerificationEmail(email: string, code: string) {
  try {
    const transporter = await initEmailService();
    if (!transporter) {
      console.error('[Email] Transporter not initialized');
      return false;
    }

    const result = await transporter.sendMail({
      from: ENV.emailFrom,
      to: email,
      subject: 'Dijital Pazaryeri - E-posta Doğrulama Kodu',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333;">E-posta Doğrulama</h2>
          <p style="color: #666; font-size: 16px;">
            Dijital Pazaryeri hesabınızı doğrulamak için aşağıdaki kodu kullanınız:
          </p>
          <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; text-align: center; margin: 20px 0;">
            <p style="font-size: 32px; font-weight: bold; color: #2563eb; letter-spacing: 4px; margin: 0;">
              ${code}
            </p>
          </div>
          <p style="color: #999; font-size: 14px;">
            Bu kod 15 dakika geçerlidir. Eğer bu işlemi siz yapmadıysanız, bu e-postayı görmezden geliniz.
          </p>
          <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;" />
          <p style="color: #999; font-size: 12px;">
            © 2024 Dijital Pazaryeri. Tüm hakları saklıdır.
          </p>
        </div>
      `,
    });

    console.log('[Email] Verification email sent to', email);
    return true;
  } catch (error) {
    console.error('[Email] Failed to send verification email:', error);
    return false;
  }
}

export async function sendWelcomeEmail(email: string, name: string) {
  try {
    const transporter = await initEmailService();
    if (!transporter) return false;

    await transporter.sendMail({
      from: ENV.emailFrom,
      to: email,
      subject: 'Dijital Pazaryeri\'ne Hoşgeldiniz!',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333;">Hoşgeldiniz, ${name}!</h2>
          <p style="color: #666; font-size: 16px;">
            Dijital Pazaryeri hesabınız başarıyla oluşturuldu.
          </p>
          <p style="color: #666; font-size: 16px;">
            Artık güvenli alışveriş yapabilir veya ürün satabilirsiniz.
          </p>
        </div>
      `,
    });

    return true;
  } catch (error) {
    console.error('[Email] Failed to send welcome email:', error);
    return false;
  }
}
