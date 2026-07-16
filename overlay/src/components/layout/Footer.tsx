import Link from "next/link";
import CityUMark from "@/components/ui/CityUMark";
import { footer, site } from "@/theme";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-white/10 bg-footer pt-14 pb-8 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="mb-4 inline-flex items-center gap-2">
              <CityUMark className="h-8 w-8" />
              <span className="text-base font-bold tracking-tight text-white">
                {site.logo.footer.prefix}
                <span className="text-accent-400"> · {site.logo.footer.highlight}</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-footer-muted">{footer.description}</p>
          </div>
          <div>
            <h4 className="mb-3 text-xs font-bold tracking-[0.12em] text-accent-400 uppercase">
              {footer.nav.title}
            </h4>
            <ul className="space-y-2">
              {footer.nav.links.map((link) => (
                <li key={link.href}>
                  {"external" in link && link.external ? (
                    <a
                      href={link.href}
                      className="text-sm text-footer-muted hover:text-accent-400"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link href={link.href} className="text-sm text-footer-muted hover:text-accent-400">
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="mb-3 text-xs font-bold tracking-[0.12em] text-accent-400 uppercase">
              {footer.techAreas.title}
            </h4>
            <ul className="space-y-2">
              {footer.techAreas.items.map((item) => (
                <li key={item} className="text-sm text-footer-muted">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="mb-3 text-xs font-bold tracking-[0.12em] text-accent-400 uppercase">
              {footer.contact.title}
            </h4>
            <ul className="space-y-2 text-sm text-footer-muted">
              {footer.contact.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
              <li className="text-accent-400">{site.domain}</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 pt-6">
          <div className="flex flex-col items-center justify-between gap-3 md:flex-row">
            <p className="text-sm text-footer-muted">
              © 2018 – {year}{" "}
              <span className="font-semibold text-accent-400">klang.org.cn</span>
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-xs text-footer-muted/80">
              {footer.legal.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
