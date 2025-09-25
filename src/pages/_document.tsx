import { getCssText } from "@/styles";
import { Html, Head, Main, NextScript } from "next/document";

/**
 * @file _document.tsx
 * 
 * @description
 * Este arquivo define o componente personalizado de documento para a aplicação Next.js.
 * Ele permite modificar a estrutura HTML padrão, incluindo a definição do idioma,
 * a inclusão de fontes externas do Google Fonts, e a injeção de estilos globais gerados
 * pela função `getCssText()`. Também garante que os componentes principais do Next.js
 * (`Main` e `NextScript`) sejam renderizados corretamente no corpo do documento.
 * 
 * @remarks
 * - O componente `Html` define o idioma da página como inglês.
 * - As tags `<link>` otimizam o carregamento das fontes Roboto.
 * - O estilo global é inserido diretamente no `<Head>` usando `dangerouslySetInnerHTML`.
 * 
 * @module pages/_document
 */
export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin='anonymous' />
        <link href="https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,100..900;1,100..900&display=swap" rel="stylesheet" />

        <style id="stitches" dangerouslySetInnerHTML={{ __html: getCssText() }}/>
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
