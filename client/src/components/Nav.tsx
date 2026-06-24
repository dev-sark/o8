import { useEffect, useRef, useState } from "react";
import { RED } from "../config";
import { MOBILE_QUERY, useMediaQuery } from "../lib/useMediaQuery";

const navLink: React.CSSProperties = {
  color: "#dcdcde",
  textDecoration: "none",
  fontSize: 14,
  fontWeight: 500,
  letterSpacing: ".3px",
};

const NAV_LINKS = [
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

const ctaStyle: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 8,
  background: RED,
  color: "#fff",
  textDecoration: "none",
  fontWeight: 600,
  fontSize: 14,
  padding: "11px 22px",
  borderRadius: 100,
  letterSpacing: ".3px",
  boxShadow: "0 8px 22px rgba(238,28,37,.35)",
};

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  // Hide on scroll-down, reveal on scroll-up; always visible near the hero/top.
  const [hidden, setHidden] = useState(false);
  const isMobile = useMediaQuery(MOBILE_QUERY);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastY = useRef(0);
  const menuOpenRef = useRef(false);
  menuOpenRef.current = menuOpen;

  // Leaving the mobile breakpoint closes the menu.
  useEffect(() => {
    if (!isMobile) setMenuOpen(false);
  }, [isMobile]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);

      // Never hide the bar while the mobile menu is open.
      if (menuOpenRef.current) {
        setHidden(false);
        lastY.current = y;
        return;
      }

      const goingDown = y > lastY.current;
      const delta = Math.abs(y - lastY.current);

      if (y < 120) {
        setHidden(false); // at/near the hero — always show
      } else if (delta > 6) {
        setHidden(goingDown); // hide going down, show going up
      }
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solidBg = scrolled || (isMobile && menuOpen);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "18px clamp(20px,5vw,64px)",
        transform: hidden ? "translateY(-100%)" : "translateY(0)",
        transition:
          "transform .35s ease,background .35s ease,box-shadow .35s ease,backdrop-filter .35s ease",
        background: solidBg ? "rgba(8,8,8,.92)" : "rgba(8,8,8,0)",
        backdropFilter: "blur(10px)",
        borderBottom: `1px solid ${solidBg ? "#1a1a1a" : "transparent"}`,
      }}
    >
      <a
        href="#home"
        onClick={() => setMenuOpen(false)}
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          textDecoration: "none",
        }}
      >
        <span
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 42,
            height: 42,
            background: RED,
            borderRadius: 11,
            fontFamily: "'Anton'",
            fontSize: 21,
            color: "#fff",
            letterSpacing: ".5px",
            boxShadow: "0 6px 20px rgba(238,28,37,.4)",
          }}
        >
          O8
        </span>
        <span style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
          <span
            style={{
              fontFamily: "'Anton'",
              fontSize: 20,
              letterSpacing: "1px",
              color: "#fff",
            }}
          >
            MEDIA
          </span>
          <span
            style={{
              fontSize: 8,
              letterSpacing: "2.5px",
              color: RED,
              fontWeight: 600,
              marginTop: 3,
            }}
          >
            DIGITAL · VIDEOGRAPHY
          </span>
        </span>
      </a>

      {/* ---- desktop links ---- */}
      {!isMobile && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "clamp(16px,2.4vw,38px)",
          }}
        >
          {NAV_LINKS.map((l) => (
            <a key={l.href} className="o8-navlink" href={l.href} style={navLink}>
              {l.label}
            </a>
          ))}
          <a className="o8-btn-accent" href="#book" style={ctaStyle}>
            Book a Session →
          </a>
        </div>
      )}

      {/* ---- mobile hamburger ---- */}
      {isMobile && (
        <button
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            gap: 5,
            width: 42,
            height: 42,
            background: "transparent",
            border: "none",
            cursor: "pointer",
            padding: 0,
            zIndex: 110,
          }}
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              style={{
                width: 24,
                height: 2,
                background: "#fff",
                borderRadius: 2,
                transition: "transform .3s ease,opacity .2s ease",
                transform:
                  menuOpen && i === 0
                    ? "translateY(7px) rotate(45deg)"
                    : menuOpen && i === 2
                    ? "translateY(-7px) rotate(-45deg)"
                    : "none",
                opacity: menuOpen && i === 1 ? 0 : 1,
              }}
            />
          ))}
        </button>
      )}

      {/* ---- mobile dropdown panel ---- */}
      {isMobile && menuOpen && (
        <div
          style={{
            position: "absolute",
            top: "100%",
            left: 0,
            right: 0,
            display: "flex",
            flexDirection: "column",
            gap: 4,
            padding: "12px clamp(20px,5vw,64px) 26px",
            background: "rgba(8,8,8,.97)",
            backdropFilter: "blur(12px)",
            borderBottom: "1px solid #1a1a1a",
            boxShadow: "0 24px 50px rgba(0,0,0,.5)",
            animation: "o8fade .25s ease both",
          }}
        >
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              className="o8-navlink"
              href={l.href}
              onClick={() => setMenuOpen(false)}
              style={{
                ...navLink,
                fontSize: 17,
                padding: "14px 4px",
                borderBottom: "1px solid #161616",
              }}
            >
              {l.label}
            </a>
          ))}
          <a
            className="o8-btn-accent"
            href="#book"
            onClick={() => setMenuOpen(false)}
            style={{ ...ctaStyle, marginTop: 16, padding: "15px 22px", fontSize: 15 }}
          >
            Book a Session →
          </a>
        </div>
      )}
    </nav>
  );
}
