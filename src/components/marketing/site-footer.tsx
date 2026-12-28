import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { FOOTER_NAV } from "@/lib/marketing/nav";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-[#1d1b18] text-white dark:bg-[#0f0e0c]">
      <div className="container-page py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div className="max-w-xs">
            <Logo className="[&>span:last-child]:text-white" />
            <p className="mt-4 text-[#cfc8bb]">
              Le site, les factures et l&apos;agenda des artisans francophones.
            </p>
            <p className="mt-3 text-[15px] text-[#cfc8bb]">France, Belgique, Luxembourg</p>
          </div>

          {FOOTER_NAV.map((col) => (
            <div key={col.title}>
              <h3 className="text-lg font-bold">{col.title}</h3>
              <ul className="mt-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="inline-block py-1.5 text-[#cfc8bb] transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-12 text-[15px] text-[#cfc8bb]">
          © {year} Traballo. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
}
