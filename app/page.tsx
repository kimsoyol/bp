import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Products from "@/components/Product";
import ShopCollections from "@/components/ShopCollections";
import WhatsNew from "@/components/WhatsNew";
import Image from "next/image";

export default function Home() {
  return (
    <main>

      <ShopCollections />
      <Products />
      <WhatsNew />

    </main>
  );
}
