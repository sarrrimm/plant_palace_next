import Navbar from "@/components/Navbar";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";
import GoBackButton from "@/components/BackButton";
export const metadata = {
  title: "Plant Palace",
  description: "Yet another ecommerce store",
};

export default function RootLayout({ children }) {
  return (
    <CartProvider>
      <WishlistProvider>
        <html lang="en">
          <body>
            <Navbar />
            <GoBackButton />
            {children}
          </body>
        </html>
      </WishlistProvider>
    </CartProvider>
  );
}
