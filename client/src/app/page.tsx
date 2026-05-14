import Header from "@/widget/common/Header";
import HeroBanner from "@/widget/common/HeroBanner";
import GalleryArch from "@/widget/gallery/GalleryArch";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Header />
      <HeroBanner />
      <GalleryArch />
    </main>
  );
}
