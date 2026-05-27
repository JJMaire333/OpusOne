import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import Stripe from "https://esm.sh/stripe@11.1.0?target=deno";

const stripe = new Stripe(Deno.env.get("STRIPE_SECRET_KEY") as string, {
  apiVersion: "2022-11-15",
  httpClient: Stripe.createFetchHttpClient(),
});

const cryptoProvider = Stripe.createSubtleCryptoProvider();

serve(async (req) => {
  const signature = req.headers.get("Stripe-Signature");

  if (!signature) {
    return new Response("No signature provided", { status: 400 });
  }

  try {
    const body = await req.text();
    const endpointSecret = Deno.env.get("STRIPE_WEBHOOK_SECRET") as string;
    
    let event;
    try {
      event = await stripe.webhooks.constructEventAsync(
        body,
        signature,
        endpointSecret,
        undefined,
        cryptoProvider
      );
    } catch (err) {
      console.error(`Webhook signature verification failed: ${err.message}`);
      return new Response(`Webhook Error: ${err.message}`, { status: 400 });
    }

    if (event.type === "checkout.session.completed") {
      const session = event.data.object as Stripe.Checkout.Session;
      
      // The client_reference_id contains the Supabase User ID passed from the frontend
      const userId = session.client_reference_id;

      if (userId) {
        // Initialize Supabase Admin client to bypass RLS and grant credits
        const supabaseUrl = Deno.env.get("SUPABASE_URL") as string;
        const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") as string;
        
        const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey);

        // Stripe total amount is in cents (e.g. $100 = 10000 cents)
        // We grant 1 Neural Credit per cent ($1 = 100 credits)
        const amountTotal = session.amount_total || 10000; // fallback to 10000 cents if null
        const creditsToAdd = Math.round(amountTotal / 1); // 1 credit per cent

        const { error } = await supabaseAdmin.rpc('increment_credits', {
          user_id: userId,
          amount: creditsToAdd
        });

        if (error) {
          console.error("Failed to update user credits:", error);
          return new Response("Database update failed", { status: 500 });
        }
        
        console.log(`Successfully added ${creditsToAdd} credits to user ${userId}`);
      }
    }

    return new Response(JSON.stringify({ received: true }), { status: 200 });
  } catch (err) {
    console.error("Webhook processing error:", err);
    return new Response("Internal Server Error", { status: 500 });
  }
});
