import type { Metadata } from 'next';
import { SessionProvider } from 'next-auth/react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: 'Veloura - Premium Gifts for Dubai & UAE',
  description:
    'Discover luxury gifts for every occasion in Dubai. Premium flowers, cakes, chocolates, watches, jewelry and more.',
  keywords:
    'gifts Dubai, luxury gifts UAE, birthday gifts, anniversary gifts, corporate gifts, same-day delivery',
  viewport: 'width=device-width, initial-scale=1',
  openGraph: {
    title: 'Veloura - Premium Gifts for Dubai & UAE',
    description: 'Luxury gifts delivered to your doorstep in Dubai',
    type: 'website',
    url: 'https://veloura.ae',
    siteName: 'Veloura',
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="theme-color" content="#C8A96A" />
      </head>
      <body className="bg-background text-foreground">
        <SessionProvider>
          <Header />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </SessionProvider>
      </body>
    </html>
  );
}
