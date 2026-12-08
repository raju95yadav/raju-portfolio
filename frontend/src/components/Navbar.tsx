import { useState, useEffect, useRef } from "react";
import {
  BriefcaseBusiness,
  FolderCode,
  House,
  Mail,
  Moon,
  Search,
  Sun,
  UserRound,
} from "lucide-react";

const navItems = [
  { name: "Home", icon: House, id: "home" },
  { name: "About", icon: UserRound, id: "about" },
  { name: "Experience", icon: BriefcaseBusiness, id: "experience" },
  { name: "Projects", icon: FolderCode, id: "projects" },
  { name: "Contact", icon: Mail, id: "contact" },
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
  const [searchQuery, setSearchQuery] = useState("");
  const [theme, setTheme] = useState<"dark" | "light">(
    () => (localStorage.getItem("portfolio-theme") === "light" ? "light" : "dark"),
  );
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchPanelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => {
      const activePosition = window.scrollY + 160;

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

      if (window.scrollY < 120) setActiveId("home");
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!searchOpen) return;

    searchInputRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSearchOpen(false);
    };
    const handlePointerDown = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !searchPanelRef.current?.contains(event.target)
      ) {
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
    <header className="top-navbar">
      <nav className="floating-navbar" aria-label="Main navigation">
        {navItems.map(({ name, icon: Icon, id }) => (
          <a
            key={id}
            href={`#${id}`}
            className={`floating-navbar__item ${
              activeId === id ? "floating-navbar__item--active" : ""
            }`}
            aria-label={name}
            aria-current={activeId === id ? "location" : undefined}
            onClick={() => setActiveId(id)}
          >
            <Icon aria-hidden="true" size={19} strokeWidth={1.8} />
            <span className="floating-navbar__label" aria-hidden="true">
              {name}
            </span>
          </a>
        ))}
      </nav>

      <div className="top-navbar__actions">
        <button
          type="button"
          className="theme-toggle"
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          onClick={() => setTheme((current) => (current === "dark" ? "light" : "dark"))}
        >
          {theme === "dark" ? (
            <Sun aria-hidden="true" size={19} strokeWidth={1.8} />
          ) : (
            <Moon aria-hidden="true" size={19} strokeWidth={1.8} />
          )}
        </button>

        <div className="top-navbar__search" ref={searchPanelRef}>
          <button
            type="button"
            className="search-toggle"
            aria-label={searchOpen ? "Close search" : "Open search"}
            aria-expanded={searchOpen}
            aria-controls={searchOpen ? "portfolio-search" : undefined}
            onClick={() => {
              setSearchOpen((open) => !open);
              setSearchQuery("");
            }}
          >
            <Search aria-hidden="true" size={19} strokeWidth={1.8} />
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
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Try a skill or project..."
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
      </div>
    </header>
  );
}
