import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  Award, 
  Heart, 
  ExternalLink, 
  MessageCircle,
  Youtube,
  Gamepad2
} from "lucide-react";

const footerLinks = {
  pages: [
    { href: "/about", label: "About" },
    { href: "/categories", label: "Categories" },
    { href: "/vote", label: "Vote" },
    { href: "/results", label: "Results" },
  ],
  community: [
    { 
      href: "https://reddit.com/r/AnimeIndian", 
      label: "r/AnimeIndian",
      icon: MessageCircle,
      external: true 
    },
    { 
      href: "https://youtube.com/@AnimeIndian", 
      label: "YouTube",
      icon: Youtube,
      external: true 
    },
    { 
      href: "https://discord.gg/animeindian", 
      label: "Discord",
      icon: Gamepad2,
      external: true 
    },
  ],
};

const Footer = () => {
  return (
    <footer className="relative bg-dark border-t border-gold/10 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center">
                <Award className="w-7 h-7 text-dark" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold text-gold-gradient">
                  AnimeAward
                </span>
                <span className="text-sm text-gold/60">by r/AnimeIndian</span>
              </div>
            </Link>
            <p className="text-white/60 max-w-md mb-6 leading-relaxed">
              Celebrating the best of anime with the Indian otaku community. 
              Cast your votes and be part of India&apos;s premier anime awards.
            </p>
            <div className="flex items-center gap-4">
              {footerLinks.community.map((link) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold hover:bg-gold hover:text-dark transition-colors duration-300"
                  aria-label={link.label}
                >
                  <link.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-gold font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {footerLinks.pages.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-white/60 hover:text-gold transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-gold/50 group-hover:bg-gold transition-colors" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-gold font-semibold mb-6">Community</h3>
            <ul className="space-y-3">
              {footerLinks.community.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/60 hover:text-gold transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <link.icon className="w-4 h-4 text-gold/50 group-hover:text-gold transition-colors" />
                    {link.label}
                    <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="https://otakubhaskar.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/60 hover:text-gold transition-colors duration-300 flex items-center gap-2 group"
                >
                  <span className="w-4 h-4 flex items-center justify-center text-gold/50 group-hover:text-gold transition-colors text-xs font-bold">
                    OB
                  </span>
                  Otaku Bhaskar Magazine
                  <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-gold/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/40 text-sm text-center md:text-left">
              &copy; {new Date().getFullYear()} AnimeAward by r/AnimeIndian. All rights reserved.
            </p>
            <p className="text-white/40 text-sm flex items-center gap-1">
              Made with <Heart className="w-4 h-4 text-red-500 fill-red-500" /> by{" "}
              <span className="text-gold/60">Otaku Bhaskar Team</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
