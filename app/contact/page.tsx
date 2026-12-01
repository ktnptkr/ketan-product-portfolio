import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Linkedin, Mail, MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/site";

export const metadata = { title: "How to Reach Me | Ketan Patkar" };

export default function ContactPage() {
  return (
    <section className="shell page-top contact-page">
      <Link className="back-link" href="/"><ArrowLeft size={15}/> Back to home</Link>
      <p className="eyebrow"><span className="eyebrow-line"/> HOW TO REACH ME</p>
      <h1>Good conversations<br/><em>start with a problem worth solving.</em></h1>
      <p className="lead">If you’re exploring product leadership, digital lending, BFSI transformation or an interesting product challenge, I’d be glad to connect.</p>
      <div className="contact-options">
        <a className="contact-option" href={`mailto:${siteConfig.email}`}>
          <span className="contact-icon"><Mail size={21}/></span><span><strong>Email</strong><small>{siteConfig.email}</small></span><ArrowUpRight size={17}/>
        </a>
        <a className="contact-option" href={siteConfig.linkedin} target="_blank" rel="noreferrer">
          <span className="contact-icon"><Linkedin size={21}/></span><span><strong>LinkedIn</strong><small>Connect professionally</small></span><ArrowUpRight size={17}/>
        </a>
      </div>
      <p className="contact-openness">Open to conversations around senior BFSI product leadership, digital lending, risk and fraud transformation, and selected advisory or product-building collaborations.</p>
      <div className="contact-note"><MessageCircle size={18}/><p><strong>A note on this page</strong><br/>Update the email and LinkedIn values in lib/site.ts with the public details you want recruiters and hiring managers to use. You can also use this page to discuss product leadership opportunities or advisory conversations.</p></div>
    </section>
  );
}
