export function PortfolioBackground() {
  return (
    <div className="portfolio-bg" aria-hidden="true">
      <div className="portfolio-bg__hex-layer" />
      <div className="portfolio-bg__hex-spotlight" />
      {/* <div className="portfolio-bg__ribbed-panel">
        <span className="portfolio-bg__beam portfolio-bg__beam--left" />
        <span className="portfolio-bg__beam portfolio-bg__beam--right" />
      </div> */}
      <div className="portfolio-bg__vignette" />
    </div>
  );
}
