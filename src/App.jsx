import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CatDivider from "./components/CatDivider";
import MenuSection from "./components/MenuSection";
import GallerySection from "./components/GallerySection";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#3C2A21]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <CatDivider />
        <MenuSection />
        <GallerySection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
