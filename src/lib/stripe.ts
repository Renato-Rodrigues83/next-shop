import Stripe from "stripe";

/**
 * Instância do cliente Stripe configurada com a chave secreta e informações do aplicativo.
 *
 * @remarks
 * Esta instância é inicializada usando a chave secreta do Stripe das variáveis de ambiente.
 * A versão da API é definida como '2025-08-27.basil'. A propriedade `appInfo` é usada para identificar
 * o aplicativo como 'NextShop' no dashboard e nos logs do Stripe.
 *
 * @see {@link https://stripe.com/docs/api/versioning} para mais informações sobre versões da API do Stripe.
 *
 * @throws Lança um erro se `process.env.STRIPE_SECRET_KEY` não estiver definida.
 */
export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
    apiVersion: '2025-08-27.basil',
    appInfo: {
        name: 'NextShop'
    },
})