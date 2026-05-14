import HeroBanner from "@/widget/common/HeroBanner";
import Footer from "@/widget/common/Footer";
import GalleryArch from "@/widget/gallery/GalleryArch";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <HeroBanner />
      <GalleryArch />
      <Footer />
    </main>
  );
}
