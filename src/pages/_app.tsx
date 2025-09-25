import { globalStyles } from "@/styles/global";
import { Container, Header } from "@/styles/pages/app";
import type { AppProps } from "next/app";

globalStyles();

/**
 * Componente principal do aplicativo Next.js.
 *
 * @param Component - O componente de página que será renderizado.
 * @param pageProps - As propriedades que serão passadas para o componente de página.
 *
 * Este componente envolve todas as páginas com um container e um cabeçalho padrão.
 */
export default function App({ Component, pageProps }: AppProps) {
  return (
    <Container>
      <Header>
        <h1>Next Shop.</h1>
      </Header>
      <Component {...pageProps} />
    </Container>
  )
}
