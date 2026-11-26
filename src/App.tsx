import { AppLayout } from "@/components/layout/AppLayout";
import { HeroSection } from "@/sections/HeroSection";
import { Marquee } from "@/sections/Marquee";
import { SectionPlaceholders } from "@/sections/SectionPlaceholders";

function App() {
  return (
    <AppLayout>
      <HeroSection />
      <Marquee />
      <SectionPlaceholders />
    </AppLayout>
  );
}

export default App;