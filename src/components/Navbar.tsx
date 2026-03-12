import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, User, LogOut, Award } from "lucide-react";
import { cn } from "@/lib/utils";

interface NavbarProps {
  isAuthenticated?: boolean;
  user?: {
    displayName?: string;
    avatarUrl?: string;
  } | null;
  onSignOut?: () => void;
}

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/categories", label: "Categories" },
  { href: "/vote", label: "Vote" },
  { href: "/results", label: "Results" },
  { href: "/about", label: "About" },
];

const Navbar = ({ isAuthenticated = false, user = null, onSignOut }: NavbarProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          isScrolled
            ? "bg-dark/90 backdrop-blur-xl border-b border-gold/10"
            : "bg-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <Link to="/" className="flex items-center gap-3 group">
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center">
                  <Award className="w-6 h-6 text-dark" />
                </div>
                <div className="absolute inset-0 rounded-full bg-gold/30 blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
              <div className="flex flex-col">
                <span className="text-lg font-bold text-gold-gradient">
                  AnimeAward
                </span>
                <span className="text-xs text-gold/60 -mt-1">by r/AnimeIndian</span>
              </div>
            </Link>

            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link 
                  key={link.href} 
                  to={link.href} 
                  className="relative group"
                >
                  <span className={cn(
                    "text-sm font-medium transition-colors duration-300",
                    location.pathname === link.href ? "text-gold" : "text-white/70 hover:text-gold"
                  )}>
                    {link.label}
                  </span>
                  {location.pathname === link.href && (
                    <motion.span
                      layoutId="navUnderline"
                      className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-gold to-gold-light"
                    />
                  )}
                </Link>
              ))}
            </div>

            <div className="hidden md:flex items-center gap-4">
              {isAuthenticated ? (
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2 text-gold/80">
                    <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center">
                      <User className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-medium">
                      {user?.displayName || "User"}
                    </span>
                  </div>
                  <button
                    onClick={onSignOut}
                    className="p-2 rounded-full hover:bg-gold/10 text-gold/60 hover:text-gold transition-colors"
                  >
                    <LogOut className="w-5 h-5" />
                  </button>
                </div>
              ) : (
                <Link
                  to="/vote"
                  className="relative overflow-hidden bg-gradient-to-r from-gold to-gold-dark text-dark font-semibold px-6 py-2.5 rounded-full hover:shadow-lg hover:shadow-gold/40 transition-all duration-300"
                >
                  Sign In to Vote
                </Link>
              )}
            </div>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-gold hover:bg-gold/10 transition-colors"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 top-20 z-40 md:hidden"
          >
            <div className="mx-4 p-6 rounded-2xl bg-dark/95 backdrop-blur-xl border border-gold/20">
              <div className="flex flex-col gap-4">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link
                      to={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={cn(
                        "block py-3 px-4 rounded-xl transition-all",
                        location.pathname === link.href 
                          ? "text-gold bg-gold/10" 
                          : "text-white/70 hover:text-gold hover:bg-gold/10"
                      )}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}

                <div className="border-t border-gold/10 pt-4 mt-2">
                  {isAuthenticated ? (
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center">
                          <User className="w-5 h-5 text-gold" />
                        </div>
                        <span className="text-gold font-medium">
                          {user?.displayName || "User"}
                        </span>
                      </div>
                      <button
                        onClick={onSignOut}
                        className="p-2 rounded-full bg-gold/10 text-gold"
                      >
                        <LogOut className="w-5 h-5" />
                      </button>
                    </div>
                  ) : (
                    <Link
                      to="/vote"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block w-full text-center py-3 rounded-full bg-gradient-to-r from-gold to-gold-dark text-dark font-semibold"
                    >
                      Sign In to Vote
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
