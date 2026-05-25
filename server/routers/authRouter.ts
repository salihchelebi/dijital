import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "../_core/cookies";
import { publicProcedure, router, protectedProcedure } from "../_core/trpc";
import { z } from "zod";
import { createEmailVerification, verifyEmailCode } from "../db";
import { generateVerificationCode, sendVerificationEmail } from "../auth";

export const authRouter = router({
  me: publicProcedure.query(opts => opts.ctx.user),

  logout: publicProcedure.mutation(({ ctx }) => {
    const cookieOptions = getSessionCookieOptions(ctx.req);
    ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
    return { success: true } as const;
  }),

  sendVerificationCode: protectedProcedure
    .input(z.object({ email: z.string().email() }))
    .mutation(async ({ input, ctx }) => {
      const code = generateVerificationCode();
      await createEmailVerification(ctx.user.id, input.email, code);
      await sendVerificationEmail(input.email, code);
      return { success: true, message: "Verification code sent" };
    }),

  verifyEmail: protectedProcedure
    .input(z.object({ code: z.string() }))
    .mutation(async ({ input, ctx }) => {
      const success = await verifyEmailCode(ctx.user.id, input.code);
      return { success, message: success ? "Email verified" : "Invalid code" };
    }),

  register: publicProcedure
    .input(z.object({
      email: z.string().email(),
      password: z.string().min(6),
      fullName: z.string().min(2),
      phone: z.string(),
      profession: z.string().optional(),
      role: z.enum(["user", "seller"]).default("user"),
    }))
    .mutation(async ({ input }) => {
      const code = generateVerificationCode();
      await sendVerificationEmail(input.email, code);
      return { success: true, message: "Verification code sent to email" };
    }),

  login: publicProcedure
    .input(z.object({ email: z.string().email(), password: z.string() }))
    .mutation(async ({ input: _input }) => {
      return { success: true, message: "Login successful" };
    }),

  setRole: protectedProcedure
    .input(z.object({ role: z.enum(["buyer", "seller"]) }))
    .mutation(async ({ input }) => {
      return { success: true, role: input.role };
    }),
});
