import "server-only";

import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

const COOKIE_NAME = "keitiem_sales_session";
const SESSION_DURATION_SECONDS = 60 * 60 * 8;

export type SalesSession = {
  userId: string;
  email: string;
  role: "manager" | "associate";
  associateId: string | null;
};

function getSessionSecret(): Uint8Array {
  const secret = process.env.SALES_SESSION_SECRET;

  if (!secret || secret.length < 32) {
    throw new Error(
      "SALES_SESSION_SECRET must contain at least 32 characters."
    );
  }

  return new TextEncoder().encode(secret);
}

export async function createSalesSession(session: SalesSession) {
  const token = await new SignJWT({
    email: session.email,
    role: session.role,
    associateId: session.associateId,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(session.userId)
    .setIssuedAt()
    .setExpirationTime("8h")
    .sign(getSessionSecret());

  const cookieStore = await cookies();

  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_DURATION_SECONDS,
  });
}

export async function getSalesSession(): Promise<SalesSession | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;

  if (!token) {
    return null;
  }

  try {
    const { payload } = await jwtVerify(token, getSessionSecret(), {
      algorithms: ["HS256"],
    });

    if (
      typeof payload.sub !== "string" ||
      typeof payload.email !== "string" ||
      (payload.role !== "manager" && payload.role !== "associate") ||
      !(
        typeof payload.associateId === "string" ||
        payload.associateId === null
      )
    ) {
      return null;
    }

    return {
      userId: payload.sub,
      email: payload.email,
      role: payload.role,
      associateId: payload.associateId,
    };
  } catch {
    return null;
  }
}

export async function destroySalesSession() {
  const cookieStore = await cookies();

  cookieStore.set(COOKIE_NAME, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
}
