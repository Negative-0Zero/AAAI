import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

interface AnimatedButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  to?: string;
  href?: string;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  disabled?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
  type?: "button" | "submit" | "reset";
}

const AnimatedButton = ({
  children,
  onClick,
  to,
  href,
  variant = "primary",
  size = "md",
  className,
  disabled = false,
  loading = false,
  icon,
  iconPosition = "right",
  type = "button",
}: AnimatedButtonProps) => {
  const [ripples, setRipples] = useState<
    { x: number; y: number; id: number }[]
  >([]);

  const handleClick = (e: React.MouseEvent) => {
    if (disabled || loading) return;

    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = Date.now();

    setRipples((prev) => [...prev, { x, y, id }]);
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 600);

    onClick?.();
  };

  const variants = {
    primary:
      "bg-gradient-to-r from-gold to-gold-dark text-dark font-semibold hover:shadow-lg hover:shadow-gold/40",
    secondary:
      "bg-dark-light text-gold border border-gold/30 hover:border-gold hover:bg-dark-lighter",
    outline:
      "bg-transparent text-gold border-2 border-gold hover:bg-gold/10",
    ghost: "bg-transparent text-gold hover:bg-gold/10",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  const baseClasses = cn(
    "relative overflow-hidden rounded-full transition-all duration-300",
    "flex items-center justify-center gap-2",
    "focus:outline-none focus:ring-2 focus:ring-gold/50 focus:ring-offset-2 focus:ring-offset-dark",
    "disabled:opacity-50 disabled:cursor-not-allowed",
    variants[variant],
    sizes[size],
    className
  );

  const content = (
    <>
      {ripples.map((ripple) => (
        <motion.span
          key={ripple.id}
          initial={{ scale: 0, opacity: 0.5 }}
          animate={{ scale: 4, opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="absolute rounded-full bg-white/30 pointer-events-none"
          style={{
            left: ripple.x,
            top: ripple.y,
            width: 10,
            height: 10,
            marginLeft: -5,
            marginTop: -5,
          }}
        />
      ))}

      <motion.div
        className="absolute inset-0 rounded-full opacity-0"
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        style={{
          background:
            variant === "primary"
              ? "linear-gradient(135deg, rgba(245, 230, 161, 0.3), transparent)"
              : "linear-gradient(135deg, rgba(212, 175, 55, 0.2), transparent)",
        }}
      />

      <span className="relative z-10 flex items-center gap-2">
        {icon && iconPosition === "left" && (
          <span>{icon}</span>
        )}
        {loading ? (
          <span className="inline-block w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
        ) : (
          children
        )}
        {icon && iconPosition === "right" && (
          <span>{icon}</span>
        )}
      </span>
    </>
  );

  if (to) {
    return (
      <Link to={to} className={baseClasses} onClick={handleClick}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        className={baseClasses}
        onClick={handleClick}
        target="_blank"
        rel="noopener noreferrer"
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={baseClasses}
      onClick={handleClick}
      disabled={disabled || loading}
    >
      {content}
    </button>
  );
};

export default AnimatedButton;
