import { z } from "zod";
import { consumeRateLimit } from "@/lib/rate-limit";
import { getOrCreateVisitorToken } from "@/lib/visitor-token";
import { sendGuestEmailVerificationCode, verifyGuestEmailCode } from "@/lib/guest-email-verification";

const emailSchema = z.string().trim().email().max(254);
const verificationRequestSchema = z.discriminatedUnion("action", [
  z.object({ action: z.literal("send"), email: emailSchema }),
  z.object({ action: z.literal("verify"), email: emailSchema, code: z.string().regex(/^\d{6}$/) }),
]);

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "Invalid verification request." }, { status: 400 });
  }

  const parsed = verificationRequestSchema.safeParse(payload);
  if (!parsed.success) {
    return Response.json({ error: "Enter a valid email address and verification code." }, { status: 400 });
  }

  try {
    const visitorToken = await getOrCreateVisitorToken();
    const normalizedEmail = parsed.data.email.trim().toLowerCase();

    if (parsed.data.action === "send") {
      const visitorLimit = await consumeRateLimit(visitorToken, "email-code-send", 3, 60 * 60 * 1000);
      if (!visitorLimit.allowed) {
        return Response.json(
          { error: "Too many verification codes requested. Please try again later." },
          { status: 429, headers: { "Retry-After": String(visitorLimit.retryAfterSeconds) } }
        );
      }

      const emailLimit = await consumeRateLimit(normalizedEmail, "email-code-send", 3, 60 * 60 * 1000);
      if (!emailLimit.allowed) {
        return Response.json(
          { error: "Too many verification codes requested. Please try again later." },
          { status: 429, headers: { "Retry-After": String(emailLimit.retryAfterSeconds) } }
        );
      }

      await sendGuestEmailVerificationCode(visitorToken, normalizedEmail);
      return Response.json({ message: "If the address can receive email, a verification code will arrive shortly." });
    }

    const visitorLimit = await consumeRateLimit(visitorToken, "email-code-attempt", 10, 60 * 60 * 1000);
    if (!visitorLimit.allowed) {
      return Response.json(
        { error: "Too many verification attempts. Please try again later." },
        { status: 429, headers: { "Retry-After": String(visitorLimit.retryAfterSeconds) } }
      );
    }

    const emailLimit = await consumeRateLimit(normalizedEmail, "email-code-attempt", 10, 60 * 60 * 1000);
    if (!emailLimit.allowed) {
      return Response.json(
        { error: "Too many verification attempts. Please try again later." },
        { status: 429, headers: { "Retry-After": String(emailLimit.retryAfterSeconds) } }
      );
    }

    const verified = await verifyGuestEmailCode(visitorToken, normalizedEmail, parsed.data.code);
    if (!verified) {
      return Response.json({ error: "That verification code is invalid or expired." }, { status: 400 });
    }

    return Response.json({ message: "Email verified. You can now place your order." });
  } catch (error) {
    console.error("Could not process checkout email verification:", error);
    return Response.json({ error: "Email verification is temporarily unavailable." }, { status: 503 });
  }
}
