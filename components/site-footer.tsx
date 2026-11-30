import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <div><Link className="brand footer-brand" href="/">KP<span>.</span></Link><p>Product thinking. Business outcomes. Digital innovation.</p></div>
        <div className="footer-links"><Link href="/work">Selected work</Link><Link href="/who-is-ketan">Who is Ketan</Link><Link href="/contact">Contact <ArrowUpRight size={13}/></Link></div>
        <small>© {new Date().getFullYear()} Ketan Patkar. All rights reserved.</small>
      </div>
    </footer>
  );
}
