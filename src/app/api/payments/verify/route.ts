import { headers } from "next/headers";
import { NextResponse } from "next/server";

import { auth } from "@/lib/auth";
import { stripe } from "@/lib/stripe";

function getApiBaseUrl() {
  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL?.trim().replace(/\/+$/, "");

  if (!baseUrl) {
    throw new Error("Set NEXT_PUBLIC_API_BASE_URL in the client .env file.");
  }

  return baseUrl;
}

function getStripeId(
  value: string | { id: string } | null,
): string | undefined {
  if (typeof value === "string") return value;
  return value?.id;
}

export async function GET(request: Request) {
  try {
    const requestHeaders = await headers();
    const session = await auth.api.getSession({ headers: requestHeaders });

    if (!session) {
      return NextResponse.json(
        { error: "Sign in to confirm this payment." },
        { status: 401 },
      );
    }

    const sessionId = new URL(request.url).searchParams
      .get("session_id")
      ?.trim();

    if (!sessionId || !sessionId.startsWith("cs_")) {
      return NextResponse.json(
        { error: "A valid Stripe checkout session id is required." },
        { status: 400 },
      );
    }

    const checkout = await stripe.checkout.sessions.retrieve(sessionId, {
      expand: ["payment_intent", "subscription"],
    });

    // Session ta onno kono account er hole reject
    if (checkout.metadata?.userId !== session.user.id) {
      return NextResponse.json(
        { error: "This checkout belongs to a different account." },
        { status: 403 },
      );
    }

    if (checkout.metadata?.userRole !== session.user.userRole) {
      return NextResponse.json(
        { error: "This checkout does not match your account role." },
        { status: 403 },
      );
    }

    const isPaid =
      checkout.payment_status === "paid" ||
      checkout.payment_status === "no_payment_required";

    if (checkout.status !== "complete" || !isPaid) {
      return NextResponse.json(
        { error: "Stripe has not completed this payment yet." },
        { status: 409 },
      );
    }

    // Amount Stripe theke newa hoy, client body theke na
    const amount = (checkout.amount_total ?? 0) / 100;

    if (amount <= 0) {
      return NextResponse.json(
        { error: "Stripe did not return a paid amount for this checkout." },
        { status: 422 },
      );
    }

    const transactionId =
      getStripeId(checkout.payment_intent) ??
      getStripeId(checkout.subscription) ??
      checkout.id;

    const { token } = await auth.api.getToken({ headers: requestHeaders });

    if (!token) {
      return NextResponse.json(
        { error: "Could not create an authentication token for the API." },
        { status: 401 },
      );
    }

    const planName = checkout.metadata?.planName ?? "Pro";

    const response = await fetch(`${getApiBaseUrl()}/api/payments`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
      body: JSON.stringify({
        planName,
        amount,
        currency: checkout.currency ?? "usd",
        transactionId,
        stripeSessionId: checkout.id,
      }),
    });

    const payload: unknown = await response.json().catch(() => null);

    if (!response.ok) {
      const message =
        typeof payload === "object" &&
        payload !== null &&
        "message" in payload &&
        typeof payload.message === "string"
          ? payload.message
          : "Could not save the payment on the server.";

      return NextResponse.json({ error: message }, { status: 502 });
    }

    return NextResponse.json({
      plan: "pro",
      planName,
      amount,
      currency: checkout.currency ?? "usd",
    });
  } catch (err) {
    const error = err instanceof Error ? err : new Error(String(err));

    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
