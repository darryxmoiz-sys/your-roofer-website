import Link from "next/link";
import { FiPhone, FiMail, FiMapPin } from "react-icons/fi";
import { MdVerified } from "react-icons/md";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
  { label: "Roof Safety Check", href: "#roof-safety" },
];

const areasCovered = [
  "Birmingham",
  "Solihull",
  "Sutton Coldfield",
  "Wolverhampton",
  "Coventry",
  "Walsall",
  "Dudley",
  "West Bromwich",
  "Tamworth",
  "Lichfield",
];

export default function Footer() {
  return (
    <footer className="bg-[#1C1C1C] border-t border-[#2a2a2a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Company info */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-[#8B2635] rounded flex items-center justify-center flex-shrink-0">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="w-5 h-5 text-white"
                >
                  <path
                    d="M3 12L12 3L21 12V21H15V15H9V21H3V12Z"
                    fill="currentColor"
                  />
                </svg>
              </div>
              <span className="font-oswald text-xl font-bold text-[#F7F5F0] tracking-wider uppercase">
                YOUR ROOFER
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed font-inter mb-4">
              Birmingham&apos;s most trusted roofing contractors. Family-run
              since 2001, NFRC approved, fully insured, and backed by a
              10-year written guarantee on every job we complete.
            </p>
            <div className="flex items-center gap-2 text-[#D4A843] text-xs font-oswald uppercase tracking-widest">
              <MdVerified className="w-4 h-4" />
              NFRC Approved Contractor
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-oswald text-sm font-bold text-[#F7F5F0] uppercase tracking-widest mb-5">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="footer-link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Areas Covered */}
          <div>
            <h3 className="font-oswald text-sm font-bold text-[#F7F5F0] uppercase tracking-widest mb-5">
              Areas Covered
            </h3>
            <ul className="grid grid-cols-2 gap-y-3 gap-x-4">
              {areasCovered.map((area) => (
                <li key={area} className="footer-link text-sm">
                  {area}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-oswald text-sm font-bold text-[#F7F5F0] uppercase tracking-widest mb-5">
              Get In Touch
            </h3>
            <ul className="flex flex-col gap-4">
              <li>
                <a
                  href="tel:01210000000"
                  className="flex items-start gap-3 footer-link"
                >
                  <FiPhone className="w-4 h-4 mt-0.5 text-[#D4A843] flex-shrink-0" />
                  <span>
                    0121 XXX XXXX
                    <br />
                    <span className="text-xs text-gray-500">
                      24/7 Emergency Line
                    </span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@yourroofer.co.uk"
                  className="flex items-start gap-3 footer-link"
                >
                  <FiMail className="w-4 h-4 mt-0.5 text-[#D4A843] flex-shrink-0" />
                  info@yourroofer.co.uk
                </a>
              </li>
              <li className="flex items-start gap-3 footer-link">
                <FiMapPin className="w-4 h-4 mt-0.5 text-[#D4A843] flex-shrink-0" />
                <span>
                  123 Roofing Lane
                  <br />
                  Birmingham, B1 1AA
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#2a2a2a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-xs font-inter text-center sm:text-left">
            &copy; {new Date().getFullYear()} Your Roofer Ltd. All rights
            reserved. Company registered in England &amp; Wales.
          </p>
          <p className="text-xs font-oswald uppercase tracking-widest text-[#D4A843] text-center sm:text-right">
            NFRC Approved | TrustMark Registered | Which? Trusted Trader
          </p>
        </div>
      </div>
    </footer>
  );
}
