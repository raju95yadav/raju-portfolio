import "./App.css";
import CursorTrail from "./components/animation/CursorTrail";
import { Footer } from "./components/Footer";
import { Navbar } from "./components/Navbar";
import { PortfolioBackground } from "./components/PortfolioBackground";
import { PORTFOLIO_DATA } from "./data/portfolioData";
import { HomePage } from "./pages/HomePage";

export default function App() {
  return (
    <div className="portfolio-app">
      <PortfolioBackground />
      <CursorTrail className="cursor-trail" />
      <Navbar />
      <HomePage />
      <Footer email={PORTFOLIO_DATA.contact.email} resumePath={PORTFOLIO_DATA.hero.resumePath} />
    </div>
  );
}