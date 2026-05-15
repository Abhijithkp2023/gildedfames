import HeroBanner from "@/widget/common/HeroBanner";
import Footer from "@/widget/common/Footer";
import GalleryArch from "@/widget/gallery/GalleryArch";
import HorizontalScroll from "@/widget/horizontal-scroll/HorizontalScroll";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <HeroBanner />
      <HorizontalScroll />
      <GalleryArch />
      <Footer />
    </main>
  );
}
