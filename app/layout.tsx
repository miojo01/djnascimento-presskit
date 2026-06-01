import "./globals.css";

export const metadata = {
  title: "DJ Presskit",
  description: "Official EPK",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        {/* Força o download da imagem da Hero IMEDIATAMENTE */}
        <link 
          rel="preload" 
          href="/images/hero-first-img.jpg" 
          as="image" 
        />
      </head>
      <body>{children}</body>
    </html>
  );
}