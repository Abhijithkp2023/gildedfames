import HeroBanner from "@/widget/common/HeroBanner";
import Footer from "@/widget/common/Footer";
import GalleryArch from "@/widget/gallery/GalleryArch";
import HorizontalScroll from "@/widget/horizontal-scroll/HorizontalScroll";
import NewYearCountdown from "@/widget/countdown/NewYearCountdown";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <HeroBanner />
      <NewYearCountdown targetDate="2027-01-01T10:30:00" />
      <HorizontalScroll />
      <GalleryArch />
      <Footer />
    </main>
  );
}
