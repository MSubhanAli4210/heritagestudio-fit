import { createHmac, randomInt, timingSafeEqual } from "node:crypto";
import { Resend } from "resend";
import { getDatabase } from "@/lib/mongodb";
import { hashVisitorToken } from "@/lib/visitor-token";

const verificationLifetimeMs = 10 * 60 * 1000;
const maxVerificationAttempts = 5;

type GuestEmailVerification = {
  _id: string;
  codeHash: string;
  expiresAt: Date;
  attempts: number;
  verifiedAt?: Date;
  consumedAt?: Date;
};

function verificationSecret() {
  const secret = process.env.BETTER_AUTH_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("BETTER_AUTH_SECRET must be set to at least 32 characters to protect email verification codes.");
  }
  return secret;
}

function challengeId(visitorToken: string, email: string) {
  return createHmac("sha256", verificationSecret())
    .update(`${hashVisitorToken(visitorToken)}:${email.trim().toLowerCase()}`)
    .digest("hex");
}

function hashCode(id: string, code: string) {
  return createHmac("sha256", verificationSecret())
    .update(`guest-email-code:${id}:${code}`)
    .digest("hex");
}

export async function sendGuestEmailVerificationCode(visitorToken: string, email: string) {
  const normalizedEmail = email.trim().toLowerCase();
  const id = challengeId(visitorToken, normalizedEmail);
  const code = randomInt(0, 1_000_000).toString().padStart(6, "0");
  const codeHash = hashCode(id, code);
  const collection = (await getDatabase()).collection<GuestEmailVerification>("guestEmailVerifications");

  await collection.updateOne(
    { _id: id },
    {
      $set: {
        codeHash,
        expiresAt: new Date(Date.now() + verificationLifetimeMs),
        attempts: 0,
      },
      $unset: { verifiedAt: "", consumedAt: "" },
    },
    { upsert: true }
  );

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.AUTH_EMAIL_FROM;
  if (!apiKey || !from) {
    await collection.deleteOne({ _id: id, codeHash });
    throw new Error("Email delivery is not configured. Set RESEND_API_KEY and AUTH_EMAIL_FROM.");
  }

  try {
    const { error } = await new Resend(apiKey).emails.send({
      from,
      to: [normalizedEmail],
      subject: "Your Heritage Studio verification code",
      text: `Your Heritage Studio checkout verification code is ${code}. It expires in 10 minutes.`,
    });

    if (error) {
      throw new Error(`Could not send checkout verification email: ${error.message}`);
    }
  } catch (error) {
    try {
      await collection.deleteOne({ _id: id, codeHash });
    } catch (cleanupError) {
      console.error("Could not remove an unsent checkout verification code:", cleanupError);
    }
    throw error;
  }
}

export async function verifyGuestEmailCode(visitorToken: string, email: string, code: string) {
  const id = challengeId(visitorToken, email);
  const collection = (await getDatabase()).collection<GuestEmailVerification>("guestEmailVerifications");
  const now = new Date();
  const filter = {
    _id: id,
    expiresAt: { $gt: now },
    attempts: { $lt: maxVerificationAttempts },
    verifiedAt: { $exists: false },
    consumedAt: { $exists: false },
  };
  const challenge = await collection.findOne(filter);

  if (!challenge || !/^[0-9a-f]{64}$/.test(challenge.codeHash)) {
    return false;
  }

  const expectedHash = Buffer.from(challenge.codeHash, "hex");
  const receivedHash = Buffer.from(hashCode(id, code), "hex");
  if (!timingSafeEqual(expectedHash, receivedHash)) {
    await collection.updateOne(filter, { $inc: { attempts: 1 } });
    return false;
  }

  const result = await collection.updateOne(filter, { $set: { verifiedAt: now } });
  return result.modifiedCount === 1;
}

export async function consumeGuestEmailVerification(visitorToken: string, email: string) {
  const collection = (await getDatabase()).collection<GuestEmailVerification>("guestEmailVerifications");
  const result = await collection.findOneAndUpdate(
    {
      _id: challengeId(visitorToken, email),
      expiresAt: { $gt: new Date() },
      verifiedAt: { $exists: true },
      consumedAt: { $exists: false },
    },
    { $set: { consumedAt: new Date() } },
    { returnDocument: "after", includeResultMetadata: false }
  );

  return Boolean(result);
}
