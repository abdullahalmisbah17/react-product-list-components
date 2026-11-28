import Header from "./layout/Header";
import Footer from "./layout/Footer";
import Banner from "./layout/Banner";
import ProductSection from "./sections/ProductSection";
export default function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <Banner />
        <ProductSection />
      </main>
      <Footer />
    </div>
  );
}
