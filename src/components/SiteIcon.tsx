import type { SVGProps } from "react";

type Props = SVGProps<SVGSVGElement> & {
  name: "arrow" | "diagonal" | "menu" | "close" | "whatsapp" | "list";
};

export default function SiteIcon({ name, ...props }: Props) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {name === "arrow" && <path d="M4 12h15m-6-6 6 6-6 6" />}
      {name === "diagonal" && <path d="M6 18 18 6M8 6h10v10" />}
      {name === "menu" && <path d="M4 7h16M4 12h16M4 17h16" />}
      {name === "close" && <path d="m6 6 12 12M6 18 18 6" />}
      {name === "list" && <path d="M9 5h11M9 12h11M9 19h11M4 5h.01M4 12h.01M4 19h.01" />}
      {name === "whatsapp" && (
        <>
          <path d="M4.3 17.3 3 21l3.9-1.1A9 9 0 1 0 4.3 17.3Z" />
          <path d="M8.5 7.7c-.7.4-1 1.1-.8 2 .5 2.9 3.7 5.8 6.5 6.1 1 .1 1.8-.6 2.1-1.5l-2.4-1.2-1 .9c-1.4-.6-2.6-1.7-3.2-3l.8-1.1-1.2-2.2Z" />
        </>
      )}
    </svg>
  );
}
