// Importa a instância do Stripe configurada
import { stripe } from "@/lib/stripe";
// Importa os estilos dos containers utilizados na página de sucesso
import { ImageContainer, SuccessContainer } from "@/styles/pages/success";
// Importa o tipo para tipar o método getServerSideProps
import { GetServerSideProps } from "next";
// Importa o componente Head para manipular o head da página
import Head from "next/head";
// Importa o componente de imagem otimizada do Next.js
import Image from "next/image";
// Importa o componente de link do Next.js
import Link from "next/link";
// Importa os tipos do Stripe
import Stripe from "stripe";

// Define as propriedades esperadas pelo componente Success
interface SuccessProps {
    customerName: string;
    product: {
        name: string;
        imageUrl: string;
    }
}

// Componente de página de sucesso da compra
export default function Success({ customerName, product }: SuccessProps) {
    return (
        <>
            {/* Define o título da página e impede indexação pelos robôs */}
            <Head>
                <title>Compra efetuada | Next Shop</title>
                <meta name="robots" content="noindex" />
            </Head>
            <SuccessContainer>
                <h1>Compra Efetuada!</h1>
                {/* Exibe a imagem do produto */}
                <ImageContainer>
                    <Image src={product.imageUrl} width={120} height={110} alt="" />
                </ImageContainer>

                {/* Mensagem personalizada para o cliente */}
                <p>Boa! <strong>{customerName}</strong>, sua <strong>{product.name}</strong> já esta a caminho da sua casa! </p>

                {/* Link para voltar ao catálogo */}
                <Link href='/'>
                    Voltar ao catálogo
                </Link>
            </SuccessContainer>
        </>
    )
}

// Função para buscar dados do pedido no lado do servidor
export const getServerSideProps: GetServerSideProps = async ({ query }) => {
    // Se não houver session_id na query, redireciona para a home
    if (!query.session_id) {
        return {
            redirect: {
                destination: '/',
                permanent: false,
            }
        }
    }

    // Recupera o session_id da query
    const sessionId = String(query.session_id)

    // Busca os detalhes da sessão no Stripe, expandindo os itens da linha e produto
    const session = await stripe.checkout.sessions.retrieve(sessionId, {
        expand: ['line_items', 'line_items.data.price.product']
    })

    // Recupera o nome do cliente
    const customerName = session.customer_details?.name
    // Recupera o produto comprado
    const product = session.line_items?.data[0].price?.product as Stripe.Product

    // Retorna as props para o componente Success
    return {
        props: {
            customerName,
            product: {
                name: product.name,
                imageUrl: product.images[0],
            }
        }
    }
}