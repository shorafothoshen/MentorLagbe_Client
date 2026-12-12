import { NextResponse } from 'next/server'
import { headers } from 'next/headers'

import { auth } from '@/lib/auth'
import { stripe } from '@/lib/stripe'

export async function POST() {
  try {
    const session = await auth.api.getSession({ headers: await headers() })

    if (!session) {
      return NextResponse.json({ error: 'Sign in to subscribe to Pro.' }, { status: 401 })
    }

    const userRole = session.user.userRole
    if (session.user.role === 'admin' || (userRole !== 'student' && userRole !== 'tutor')) {
      return NextResponse.json({ error: 'Only students and tutors can subscribe to Pro.' }, { status: 403 })
    }

    const priceId = userRole === 'tutor'
      ? 'price_1UllzD0KANYLVqsbzQ2OjqQr'
      : 'price_1UlmHV0KANYLVqsb8trE0nfi';
    if (!priceId) {
      throw new Error(`Missing Stripe price ID for ${userRole} Pro.`)
    }

    const appUrl = process.env.BETTER_AUTH_URL
    if (!appUrl) {
      throw new Error('BETTER_AUTH_URL is not configured.')
    }
    const appOrigin = new URL(appUrl).origin
    const metadata = {
      userId: session.user.id,
      userRole,
      planName: userRole === 'tutor' ? 'Tutor Pro' : 'Student Pro',
    }

    const checkoutSession = await stripe.checkout.sessions.create({
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      mode: 'subscription',
      success_url: `${appOrigin}/payment/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${appOrigin}/payment/cancel`,
      customer_email: session.user.email,
      metadata,
      subscription_data: { metadata },
    });

    if (!checkoutSession.url) {
      throw new Error('Stripe did not return a Checkout URL.')
    }

    return NextResponse.json({
      url: checkoutSession.url,
      sessionId: checkoutSession.id,
    })
  } catch (err) {
    const error = err instanceof Error ? err : new Error(String(err))
    return NextResponse.json(
      { error: error.message },
      { status: 500 },
    )
  }
}