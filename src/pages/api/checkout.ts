import { stripe } from "@/lib/stripe";
import type { NextApiRequest, NextApiResponse } from "next";

// Função handler para lidar com requisições à rota /api/checkout
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  // Extrai o priceId do corpo da requisição
  const { priceId } = req.body

  // Permite apenas requisições do tipo POST
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' }) // Método não permitido
  }

  // Verifica se o priceId foi enviado
  if (!priceId) {
    return res.status(400).json({ error: 'Price not found' }) // Preço não encontrado
  }

  // URLs de sucesso e cancelamento após o checkout
  const successUrl = `${process.env.NEXT_URL}/success?session_id={CHECKOUT_SESSION_ID}`
  const cancelUrl = `${process.env.NEXT_URL}/`

  // Cria uma sessão de checkout no Stripe
  const checkoutSession = await stripe.checkout.sessions.create({
    success_url: successUrl,
    cancel_url: cancelUrl,
    mode:'payment',
    line_items: [
      {
        price: priceId,
        quantity: 1,
      }
    ]
  })

  // Retorna a URL da sessão de checkout criada
  return res.status(200).json({ checkoutUrl: checkoutSession.url })
}
