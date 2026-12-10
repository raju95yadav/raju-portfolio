import { useState, useEffect, useRef } from "react";
import {
  Menu,
  X,
  BriefcaseBusiness,
  FolderCode,
  House,
  Phone,
  // Moon,
  Search,
  // Sun,
  UserRound,
} from "lucide-react";

const navItems = [
  { name: "Home", icon: House, id: "home" },
  { name: "About", icon: UserRound, id: "about" },
  { name: "Experience", icon: BriefcaseBusiness, id: "experience" },
  { name: "Projects", icon: FolderCode, id: "projects" },
  { name: "Contact", icon: Phone, id: "contact" },
];

const searchableSections = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Skills", id: "skills" },
  { name: "Experience", id: "experience" },
  { name: "Projects", id: "projects" },
  { name: "Achievements", id: "achievements" },
  { name: "Education", id: "education" },
  { name: "Contact", id: "contact" },
];

export function Navbar() {
  const [activeId, setActiveId] = useState("home");
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  /* Dark / Light theme state commented out for now — locked to dark theme
  const [theme, setTheme] = useState<"dark" | "light">(
    () => (localStorage.getItem("portfolio-theme") === "light" ? "light" : "dark"),
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);
  */

  useEffect(() => {
    document.documentElement.dataset.theme = "dark";
  }, []);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchPanelRef = useRef<HTMLDivElement>(null);
  const menuPanelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const activePosition = window.scrollY + 140;

      for (const item of navItems) {
        const section = document.getElementById(item.id);
        if (
          section &&
          section.offsetTop <= activePosition &&
          section.offsetTop + section.offsetHeight > activePosition
        ) {
          setActiveId(item.id);
          return;
        }
      }

      if (window.scrollY < 100) setActiveId("home");
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!searchOpen) return;
    searchInputRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSearchOpen(false);
    };
    const handlePointerDown = (e: PointerEvent) => {
      if (e.target instanceof Node && !searchPanelRef.current?.contains(e.target)) {
        setSearchOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("pointerdown", handlePointerDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [searchOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const handlePointerDown = (e: PointerEvent) => {
      if (e.target instanceof Node && !menuPanelRef.current?.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    const handleResize = () => {
      if (window.innerWidth > 768) setMenuOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [menuOpen]);

  const query = searchQuery.trim().toLocaleLowerCase();
  const searchResults = query
    ? searchableSections.flatMap((section) => {
        const content = document
          .getElementById(section.id)
          ?.innerText.replace(/\s+/g, " ")
          .trim();
        const matchIndex = content?.toLocaleLowerCase().indexOf(query) ?? -1;
        if (!content || matchIndex < 0) return [];

        const start = Math.max(0, matchIndex - 32);
        const end = Math.min(content.length, matchIndex + query.length + 52);
        const excerpt = `${start > 0 ? "…" : ""}${content.slice(start, end)}${
          end < content.length ? "…" : ""
        }`;
        return [{ ...section, excerpt }];
      })
    : [];

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a href="#home" className="site-header__brand" onClick={() => setActiveId("home")}>
          {/* <span className="site-header__brand-dot" /> */}
          <span style={{ fontFamily: 'Georgia, "Times New Roman", Times, serif' }}>
            Shivam Kumar
          </span>
        </a>

        <nav className="site-header__nav" aria-label="Main navigation">
          {navItems.map(({ name, icon: Icon, id }) => (
            <a
              key={id}
              href={`#${id}`}
              className={`site-header__link ${
                activeId === id ? "site-header__link--active" : ""
              }`}
              aria-current={activeId === id ? "location" : undefined}
              onClick={() => setActiveId(id)}
            >
              <Icon aria-hidden="true" size={16} strokeWidth={1.9} />
              <span>{name}</span>
            </a>
          ))}
        </nav>

        <div className="site-header__actions">
          {/* Dark/Light Theme Button Commented Out For Now
          <button
            type="button"
            className="header-icon-btn"
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            onClick={() => setTheme((c) => (c === "dark" ? "light" : "dark"))}
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          */}

          <div className="site-header__search" ref={searchPanelRef}>
            <button
              type="button"
              className="header-icon-btn"
              aria-label={searchOpen ? "Close search" : "Open search"}
              aria-expanded={searchOpen}
              onClick={() => {
                setSearchOpen((open) => !open);
                setMenuOpen(false);
                setSearchQuery("");
              }}
            >
              <Search aria-hidden="true" size={18} strokeWidth={1.9} />
            </button>

            {searchOpen && (
              <div className="search-panel" id="portfolio-search">
                <label className="search-panel__label" htmlFor="portfolio-search-input">
                  Search this portfolio
                </label>
                <input
                  ref={searchInputRef}
                  id="portfolio-search-input"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Try a skill, project, or degree..."
                  autoComplete="off"
                />
                {query ? (
                  searchResults.length > 0 ? (
                    <ul className="search-results" aria-live="polite">
                      {searchResults.map((result) => (
                        <li key={result.id}>
                          <a
                            href={`#${result.id}`}
                            onClick={() => {
                              setSearchOpen(false);
                              setSearchQuery("");
                            }}
                          >
                            <span className="search-results__section">{result.name}</span>
                            <span className="search-results__excerpt">{result.excerpt}</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="search-panel__empty" role="status">
                      No matching content found.
                    </p>
                  )
                ) : (
                  <p className="search-panel__hint">Search skills, projects, and experience.</p>
                )}
              </div>
            )}
          </div>

          <div className="site-header__menu" ref={menuPanelRef}>
            <button
              type="button"
              className="header-icon-btn"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => {
                setMenuOpen((open) => !open);
                setSearchOpen(false);
              }}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>

            {menuOpen && (
              <nav className="mobile-menu-panel" aria-label="Mobile navigation">
                {navItems.map(({ name, icon: Icon, id }) => (
                  <a
                    key={id}
                    href={`#${id}`}
                    className={`mobile-menu-panel__item ${
                      activeId === id ? "mobile-menu-panel__item--active" : ""
                    }`}
                    onClick={() => {
                      setActiveId(id);
                      setMenuOpen(false);
                    }}
                  >
                    <Icon size={16} />
                    <span>{name}</span>
                  </a>
                ))}
              </nav>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
