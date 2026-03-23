import Link from "next/link";
import { CarFront } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-background pt-24 lg:pt-32 relative overflow-hidden flex flex-col border-t border-border/20">
      {/* Atmospheric Glow at exactly the top edge mirroring the reference abstract gradient effect */}
      <div className="absolute top-[-150px] left-1/2 -translate-x-1/2 w-full max-w-[1200px] h-[300px] bg-primary/10 blur-[120px] lg:blur-[150px] rounded-[100%] pointer-events-none z-0" />

      <div className="container mx-auto px-5 md:px-8 z-10 flex-1">
        <div className="flex flex-col lg:flex-row justify-between gap-16 mb-24 lg:mb-32">
          {/* Left: Logo */}
          <div className="lg:w-1/3">
            <Link href="/" className="inline-flex items-center gap-2 group">
              <CarFront size={22} className="text-foreground" strokeWidth={2.5} />
              <span className="text-[20px] font-medium tracking-tight text-foreground font-sans">
                GariRent
              </span>
            </Link>
          </div>

          {/* Right: Links Grid */}
          <div className="lg:w-2/3 grid grid-cols-2 md:grid-cols-4 gap-10 lg:gap-8">
            {/* Product */}
            <div>
              <h4 className="text-[13px] font-medium mb-5 text-muted-foreground">
                Product
              </h4>
              <ul className="flex flex-col gap-3.5 text-[14px] font-medium text-foreground/90">
                <li>
                  <Link href="/how-it-works" className="hover:text-primary transition-colors">
                    How it works
                  </Link>
                </li>
                <li>
                  <Link href="/features" className="hover:text-primary transition-colors">
                    Features
                  </Link>
                </li>
                <li>
                  <Link href="/pricing" className="hover:text-primary transition-colors">
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link href="/faq" className="hover:text-primary transition-colors">
                    FAQ
                  </Link>
                </li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="text-[13px] font-medium mb-5 text-muted-foreground">
                Company
              </h4>
              <ul className="flex flex-col gap-3.5 text-[14px] font-medium text-foreground/90">
                <li>
                  <Link href="/about" className="hover:text-primary transition-colors">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/careers" className="hover:text-primary transition-colors">
                    Careers
                  </Link>
                </li>
                <li>
                  <Link href="/brand" className="hover:text-primary transition-colors">
                    Brand
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-primary transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h4 className="text-[13px] font-medium mb-5 text-muted-foreground">
                Resources
              </h4>
              <ul className="flex flex-col gap-3.5 text-[14px] font-medium text-foreground/90">
                <li>
                  <Link href="/download" className="hover:text-primary transition-colors">
                    Download
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-primary transition-colors">
                    Terms of Use
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="hover:text-primary transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/support" className="hover:text-primary transition-colors">
                    Support
                  </Link>
                </li>
              </ul>
            </div>

            {/* Connect */}
            <div>
              <h4 className="text-[13px] font-medium mb-5 text-muted-foreground">
                Connect
              </h4>
              <ul className="flex flex-col gap-3.5 text-[14px] font-medium text-foreground/90">
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    X (Twitter)
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Instagram
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    YouTube
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mb-8 lg:mb-12">
          <p className="text-[13px] font-medium text-muted-foreground/80">
            &copy; {new Date().getFullYear()} GariRent, Inc. All rights reserved.
          </p>
        </div>
      </div>

      {/* Massive Typography matching reference image */}
      <div className="w-full flex justify-center items-end mt-auto px-4 z-10 pointer-events-none select-none">
        <h1 className="text-[24vw] leading-[0.72] font-sans font-medium text-foreground tracking-[-0.04em] text-center whitespace-nowrap translate-y-[20%]">
          GariRent
        </h1>
      </div>
    </footer>
  );
}
