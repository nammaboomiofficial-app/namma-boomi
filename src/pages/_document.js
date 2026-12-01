import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="ta">
      <Head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#059669" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="google-site-verification" content="EbZ4BUnBGDldyaUNZiyF7KMUFI9wBO1okLcjBX7Ymic" />
      </Head>
      <body className="antialiased">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}