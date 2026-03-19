import Link from "next/link";
import { CarFront, MapPin, Phone, Mail, Instagram, Twitter, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black pt-20 pb-10 border-t border-zinc-900">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Col */}
          <div className="col-span-1 lg:col-span-1">
            <Link href="/" className="items-center gap-2 group mb-6 inline-flex">
              <div className="bg-white text-black p-2 rounded-lg group-hover:bg-zinc-200 transition-colors">
                <CarFront size={24} strokeWidth={2.5} />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">GariRentNRepair</span>
            </Link>
            <p className="text-zinc-400 text-sm leading-relaxed mb-8 max-w-xs">
              Experience the pinnacle of automotive luxury. We offer the world&apos;s most prestigious vehicles for exceptional individuals.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 border border-zinc-800 rounded-full text-zinc-400 hover:text-white hover:border-zinc-500 transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="p-2 border border-zinc-800 rounded-full text-zinc-400 hover:text-white hover:border-zinc-500 transition-all">
                <Twitter size={20} />
              </a>
              <a href="#" className="p-2 border border-zinc-800 rounded-full text-zinc-400 hover:text-white hover:border-zinc-500 transition-all">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Links Col */}
          <div>
            <h4 className="text-white font-semibold mb-6">Company</h4>
            <ul className="flex flex-col gap-4 text-sm text-zinc-400">
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/careers" className="hover:text-white transition-colors">Careers</Link></li>
              <li><Link href="/partners" className="hover:text-white transition-colors">Partners</Link></li>
              <li><Link href="/blog" className="hover:text-white transition-colors">Journal</Link></li>
            </ul>
          </div>

          {/* Services Col */}
          <div>
            <h4 className="text-white font-semibold mb-6">Services</h4>
            <ul className="flex flex-col gap-4 text-sm text-zinc-400">
              <li><Link href="/rent" className="hover:text-white transition-colors">Daily Rentals</Link></li>
              <li><Link href="/subscribe" className="hover:text-white transition-colors">Monthly Subscription</Link></li>
              <li><Link href="/chauffeur" className="hover:text-white transition-colors">Chauffeur Service</Link></li>
              <li><Link href="/events" className="hover:text-white transition-colors">Weddings & Events</Link></li>
            </ul>
          </div>

          {/* Contact Col */}
          <div>
            <h4 className="text-white font-semibold mb-6">Contact</h4>
            <ul className="flex flex-col gap-4 text-sm text-zinc-400">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-zinc-500 mt-0.5 shrink-0" />
                <span>123 Luxury Drive, Beverly Hills<br />CA 90210, USA</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-zinc-500 shrink-0" />
                <span>+1 (800) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-zinc-500 shrink-0" />
                <span>concierge@garirentnrepair.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-zinc-900 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-zinc-500">
            &copy; {new Date().getFullYear()} GariRentNRepair. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-zinc-500">
            <Link href="/privacy" className="hover:text-zinc-300 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-zinc-300 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
