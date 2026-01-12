import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import { CartProvider } from "@/lib/cart-context";

export const metadata: Metadata = {
  title: "Leaf & Co | Quality Plants Delivered Australia-Wide",
  description: "Australia's trusted online plant store. Shop indoor plants, natives, rare specimens & more. Free shipping over $100. Expert care guides included.",
  keywords: "plants, indoor plants, houseplants, buy plants online, Australian plants, plant delivery, monstera, fiddle leaf fig, pet safe plants",
  openGraph: {
    title: "Leaf & Co | Quality Plants Delivered Australia-Wide",
    description: "Australia's trusted online plant store. Shop indoor plants, natives, rare specimens & more.",
    type: "website",
    locale: "en_AU",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <CartProvider>
          <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
