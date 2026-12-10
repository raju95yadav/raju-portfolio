import { useState } from "react";
import "./App.css";
import CursorTrail from "./components/animation/CursorTrail";
import { Footer } from "./components/Footer";
import { Navbar } from "./components/Navbar";
import { PortfolioBackground } from "./components/PortfolioBackground";
import { ResumeModal } from "./components/ResumeModal";
import { PORTFOLIO_DATA } from "./data/portfolioData";
import { HomePage } from "./pages/HomePage";

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className="portfolio-app">
      <PortfolioBackground />
      <CursorTrail className="cursor-trail" />
      <Navbar />
      <HomePage onOpenResume={() => setResumeOpen(true)} />
      <Footer
        email={PORTFOLIO_DATA.contact.email}
        onOpenResume={() => setResumeOpen(true)}
      />
      <ResumeModal
        open={resumeOpen}
        resumePath={PORTFOLIO_DATA.hero.resumePath}
        onClose={() => setResumeOpen(false)}
      />
    </div>
  );
}
