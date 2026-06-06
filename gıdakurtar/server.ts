import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import Stripe from "stripe";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Lazy Stripe initialization
  let stripe: Stripe | null = null;
  const getStripe = () => {
    const key = process.env.STRIPE_SECRET_KEY;
    if (!key) return null;
    if (!stripe) {
      stripe = new Stripe(key);
    }
    return stripe;
  };

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Create Checkout Session
  app.post("/api/create-checkout-session", async (req, res) => {
    const { pack } = req.body;
    
    const stripeClient = getStripe();
    
    // If no key, simulate success for demo purposes but log warning
    if (!stripeClient) {
      console.warn("STRIPE_SECRET_KEY not found. Simulating payment success.");
      return res.json({ 
        url: null, 
        simulated: true,
        message: "Demo mode: Ödeme simüle edildi (API anahtarı eksik)." 
      });
    }

    try {
      const session = await stripeClient.checkout.sessions.create({
        payment_method_types: ["card"],
        line_items: [
          {
            price_data: {
              currency: "try",
              product_data: {
                name: pack.title,
                description: `${pack.storeName} - Sürpriz Paket`,
                images: [pack.imageUrl],
              },
              unit_amount: Math.round(pack.discountPrice * 100),
            },
            quantity: 1,
          },
        ],
        mode: "payment",
        success_url: `${req.headers.origin}/?success=true`,
        cancel_url: `${req.headers.origin}/?canceled=true`,
      });

      res.json({ url: session.url });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Vite middleware setup
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
