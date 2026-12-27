import {RouteMotion} from "./route-motion";
import "./style.css";
import "./publication.css";
import "./editorial.css";
import "./flow.css";
import localFont from "next/font/local";
import Link from "next/link";
import { Signature } from "./signature";
import { Layers, BriefcaseBusiness, Award, UserRound, Mail, Download, ArrowUpRight, ArrowUp } from "lucide-react";
import { CopyEmail, Navigation } from "./interactive";
import { name, github, email, linkedin, degree } from "./content";
import { base } from "./url";
const display = localFont({
  src: "../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  variable: "--display",
  weight: "200 800",
});
const body = localFont({
  src: "../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  weight: "100 900",
});
const mono = localFont({
  src: "../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2",
  preload: false,
  variable: "--mono",
});
export const metadata = {
  metadataBase: new URL(base),
  title: { default: "Sondos Ahmed | " + degree, template: "%s | Sondos Ahmed" },
  description:
    "Engineering portfolio of Sondos Ahmed, a student at Egypt University of Informatics working on analog circuits, Verilog and signal processing.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body id="top"
        className={[display.variable, body.className, mono.variable].join(" ")}
      >
        <RouteMotion/>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <header>
          <div className="wrap flex items-center justify-between">
            <Link prefetch={false} href="/" aria-label="Sondos Ahmed home">
              <Signature />
            </Link>
            <Navigation>
              <Link prefetch={false} href="/projects">
                <Layers aria-hidden="true"/> Projects
              </Link>
              <Link prefetch={false} href="/#experience">
                <BriefcaseBusiness aria-hidden="true"/> Experience
              </Link>
              <Link prefetch={false} href="/#credentials"><Award aria-hidden="true"/> Certificates</Link>
              <Link prefetch={false} href="/about">
                <UserRound aria-hidden="true"/> About
              </Link>
              <a href="#contact"><Mail aria-hidden="true"/> Contact</a>
              <a className="btn" href="/Sondos-Ahmed-CV.pdf" download>
                <Download />
                Download CV
              </a>
            </Navigation>
          </div>
        </header>
        <main className="wrap" id="main">
          {children}
        </main>
        <footer id="contact">
          <svg className="signal-divider" viewBox="0 0 640 220" preserveAspectRatio="none" fill="none" aria-hidden="true">
            {Array.from({length:24},(_,i)=><path key={i} style={{animationDelay:i*30+"ms"}} stroke={i%11===0?"#a16639":"#865ea6"} strokeWidth="1.1" d={"M0 118C160 "+(90+i*6)+" 210 "+(316-11*i)+" 330 112S520 "+(-130+i*17)+" 665 "+(142-i*3)}/>)}
          </svg>
          <div className="wrap">
            <h2>Let’s connect.</h2>
            <p>
              For engineering opportunities, academic collaboration, or
              questions about my projects, feel free to reach out.
            </p>
            <div className="flex items-center flex-wrap gap-x-6 gap-y-2">
              <a href={"mailto:" + email}>{email}</a>
              <CopyEmail />
              <a href={linkedin}>
                LinkedIn <ArrowUpRight />
              </a>
              <a href={github}>GitHub <ArrowUpRight /></a>
              <a href="/Sondos-Ahmed-CV.pdf" download>
                Download CV <Download />
              </a>
            </div>
            <div className="foot flex justify-between items-center">
              <span>© {name}</span>
              <Link href="/overview">Recruiter overview <ArrowUpRight/></Link>
              <a href="#top">
                Back to top <ArrowUp />
              </a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
