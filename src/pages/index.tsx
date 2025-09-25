// Importa os estilos e componentes necessários
import { HomeContainer, Product } from "@/styles/pages/home";
import Image from "next/image";
import Head from "next/head";

import { useKeenSlider } from 'keen-slider/react'
import 'keen-slider/keen-slider.min.css'

import { stripe } from "@/lib/stripe";
import { GetStaticProps } from "next";
import { Stripe } from "stripe";
import Link from "next/link";

// Define a tipagem das props recebidas pelo componente Home
interface HomeProps {
  products: {
    id: string;
    name: string;
    imageUrl: string | null; // permite que imageUrl seja nulo
    price: string;
  }[]
}

// Componente principal da página Home
export default function Home({products} : HomeProps) {
  // Inicializa o slider com 3 itens por vez e espaçamento de 48px
  const [sliderRef] = useKeenSlider({
    slides: {
      perView: 3,
      spacing: 48,
    },
  })

  return (
    <>
      {/* Define o título da página */}
      <Head>
        <title>Home | Next Shop</title>
      </Head>
      {/* Container principal com o slider */}
      <HomeContainer ref={sliderRef} className="keen-slider">
        {/* Mapeia e renderiza cada produto */}
        {products.map(product => {
          return (
            <Link key={product.id} href={`/product/${product.id}`} prefetch={false}>
              <Product className="keen-slider__slide">
                {/* Exibe a imagem do produto. O "!" assume que imageUrl não é nulo */}
                <Image src={product.imageUrl!} alt="" width={520} height={480} />

                <footer>
                  <strong>{product.name}</strong>
                  <span>{product.price}</span>
                </footer>
              </Product>
            </Link>
          )
        })}
      </HomeContainer>
    </>
  );
}

// Função para buscar os produtos do Stripe em tempo de build (SSG)
export const getStaticProps: GetStaticProps = async () => {
  // Busca os produtos do Stripe, expandindo o preço padrão
  const response = await stripe.products.list({
    expand: ['data.default_price'],
    created: {gte: Math.floor(new Date('2025-09-09').getTime() / 1000)}
  })

  // Mapeia os dados dos produtos para o formato esperado pelo componente
  const products = response.data.map(product => {
    const price = product.default_price as Stripe.Price
    
    return {
      id: product.id,
      name: product.name,
      imageUrl: product.images[0] || null, // caso não tenha imagem, retorna null
      price: new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL',
      }).format(price.unit_amount! / 100), // formata o preço para BRL
      defaultPriceId: price.id,
    }
  })
  
  // Retorna os produtos como props e define o tempo de revalidação (ISR)
  return {
    props: {
      products,
    },
    revalidate: 60 * 60 * 2, // 2 horas
  }
}