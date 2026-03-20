import "./App.css";

import { DepoimentsSection } from "./components/DepoimentsSection";
import { FAQ } from "./components/FAQ";
import { Header } from "./components/Header";
import { HelpSection } from "./components/HelpSection";
import { HeroSection } from "./components/HeroSection";
import { InfoSection } from "./components/InfoSection";
import { ProfileSection } from "./components/ProfileSection";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { Analytics } from "@vercel/analytics/next";

function App() {
  return (
    <div className="w-full flex flex-col items-center justify-between min-h-screen overflow-x-hidden">
      <Header />
      <div className="w-full">
        <HeroSection />
        <ProfileSection />
        <InfoSection />
        <DepoimentsSection />
        <HelpSection />
        <FAQ />
        <ContactSection />
      </div>
      <Footer />
    </div>
  );
}

export default App;
