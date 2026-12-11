"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import BrandLogo from "./BrandLogo";
import SiteIcon from "./SiteIcon";
import { getWhatsAppLink, MAIN_NAVIGATION } from "../lib/site";
import { QUOTE_PATH } from "../lib/quote";
import { useQuote } from "../lib/quote-store";
import styles from "./Header.module.css";

function NavigationLinks({ pathname, onNavigate }: { pathname: string; onNavigate?: () => void }) {
  return MAIN_NAVIGATION.map(({ href, label }) => {
    const exact = pathname === href;
    const active = exact || (href !== "/" && pathname.startsWith(`${href}/`));

    return (
      <Link
        key={href}
        href={href}
        className={styles.navLink}
        data-active={active || undefined}
        aria-current={exact ? "page" : active ? "location" : undefined}
        onClick={onNavigate}
      >
        {label}
      </Link>
    );
  });
}

function QuoteLink() {
  return (
    <a
      href={getWhatsAppLink()}
      target="_blank"
      rel="noopener noreferrer"
      className={`button button-primary ${styles.quote}`}
      aria-label="Cotizar por WhatsApp"
    >
      <SiteIcon name="whatsapp" />
      <span>Cotizar por WhatsApp</span>
    </a>
  );
}

function MobileMenu({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <div
      className={styles.mobile}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          event.preventDefault();
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <button
        className={styles.menuToggle}
        type="button"
        ref={toggle}
        aria-expanded={open}
        aria-controls="mobile-navigation"
        aria-label={open ? "Cerrar menú" : "Abrir menú"}
        onClick={() => setOpen(!open)}
      >
        <SiteIcon name={open ? "close" : "menu"} />
      </button>
      <div className={styles.mobilePanel} id="mobile-navigation" hidden={!open}>
        <div className={`site-container ${styles.mobilePanelInner}`}>
          <BrandLogo variant="stacked" loading="lazy" />
          <nav aria-label="Principal">
            <NavigationLinks pathname={pathname} onNavigate={() => {
              setOpen(false);
              toggle.current?.focus();
            }} />
          </nav>
          <a className="button button-primary" href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer">
            <SiteIcon name="whatsapp" /> Cotizar por WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}

export default function Header() {
  const pathname = usePathname();
  const { lines } = useQuote();
  const count = lines.length;

  return (
    <header className={styles.header}>
      <div className={`site-container ${styles.bar}`}>
        <Link href="/" className={styles.brand} aria-label="ALUCENTER S.R.L. — Inicio">
          <span className={styles.fullBrand}><BrandLogo loading="eager" /></span>
          <span className={styles.compactBrand}><BrandLogo variant="compact" /></span>
        </Link>
        <nav className={styles.desktopNav} aria-label="Principal">
          <NavigationLinks pathname={pathname} />
        </nav>
        <div className={styles.actions}>
          <Link
            href={QUOTE_PATH}
            className={styles.quoteList}
            aria-current={pathname === QUOTE_PATH ? "page" : undefined}
            aria-label={`Mi cotización: ${count} ${count === 1 ? "selección" : "selecciones"}`}
          >
            <SiteIcon name="list" />
            <span aria-hidden="true">{count}</span>
          </Link>
          <QuoteLink />
          <MobileMenu key={pathname} pathname={pathname} />
        </div>
      </div>
    </header>
  );
}
