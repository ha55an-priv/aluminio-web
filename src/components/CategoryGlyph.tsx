const drawings: Record<string, string> = {
  "linea-25": "M9 44V19h7v18h14V24h7v13h14V19h7v25H9Zm0 0v9h49v-9M16 19l14-10h7v10m0 5 14-10m7 5L72 9v25L58 44m0 9 14-10v-9M30 24l14-10h7m-7 0v9",
  "linea-20": "M10 17h48v34H10zM34 17v34M15 22h14v24H15zM39 22h14v24H39zM10 51h48m-2-34 9-7M58 51l7-7V10H18l-8 7",
  tubos: "M10 22h30v30H10zM16 28h18v18H16zM40 22l14-12H24L10 22m30 30 14-12V10m0 16h14v26H54m14-26 8-7H54m14 33 8-7V19",
  templado: "M12 45h50v8H12zm6-7h38v7H18zm9-28h19v28H27zM33 16l7 7m-7 2 7 7m7-22 9-5v33m6 7 9-8v8l-9 8",
  "box-de-ducha": "M12 13h47v40H12zm4 4h39v32H16zm20 0v32m6-20h5m-5 5h5M59 13l10-7v39l-10 8m-36-42 9-5h37",
  accesorios: "M12 31h52v17H12zm7 17v5m37-5v5M25 31v-8h26v8m-19-8v-7h12v7M12 31l8-7h5m39 7 7-7H51m13 24 7-7V24M21 39h5m25 0h5",
  "chapas-cerraduras": "M18 10h34v43H18zM52 10l11 7v29l-11 7M22 14h26v35H22zM30 23h15m-10 3v5m2 5a3 3 0 0 0-2 5v4h4v-4a3 3 0 0 0-2-5Zm26-9h7v9h-7",
};

export default function CategoryGlyph({ slug }: { slug: string }) {
  return (
    <svg viewBox="0 0 80 62" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" aria-hidden="true">
      <path d={drawings[slug]} />
    </svg>
  );
}
