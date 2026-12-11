import type { Metadata } from "next";
import CatalogBreadcrumbs from "../../components/CatalogBreadcrumbs";
import QuoteList from "../../components/QuoteList";
import styles from "../../components/Catalog.module.css";
import quoteStyles from "../../components/Quote.module.css";

export const metadata: Metadata = {
  title: "Mi cotización | ALUCENTER S.R.L.",
  description: "Reúne tus referencias y envía una solicitud comercial a ALUCENTER por WhatsApp.",
  robots: { index: false, follow: true },
};

export default function QuotePage() {
  return (
    <>
      <section className={styles.intro}>
        <div className="site-container">
          <CatalogBreadcrumbs links={[{ href: "/", label: "Inicio" }]} current="Mi cotización" />
          <p className={styles.eyebrow}>Solicitud comercial</p>
          <h1>Mi cotización</h1>
          <p>Revisa las referencias y las cantidades antes de enviar tu consulta a un asesor.</p>
        </div>
      </section>
      <div className={`site-container ${quoteStyles.pageBody}`}><QuoteList /></div>
    </>
  );
}
