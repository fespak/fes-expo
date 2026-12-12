"use client";
import { sendGAEvent } from '@next/third-parties/google';

export default function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  onClick,
  href,
  ...props
}) {
  const baseStyles = "inline-flex items-center justify-center gap-2 font-bold rounded-full transition-all duration-300 cursor-pointer text-center select-none active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2";

  const variants = {
    // Bright cyan, for blue backgrounds
    primary: "bg-aqua text-ink hover:bg-white hover:shadow-xl hover:shadow-aqua/30 hover:-translate-y-0.5 focus-visible:outline-aqua",
    // Royal blue, for light backgrounds
    royal: "bg-royal text-white hover:bg-electric hover:shadow-xl hover:shadow-royal/30 hover:-translate-y-0.5 focus-visible:outline-royal",
    secondary: "bg-white text-ink hover:bg-ice hover:shadow-lg hover:-translate-y-0.5 focus-visible:outline-white",
    outline: "border-2 border-white/70 text-white hover:bg-white hover:text-ink hover:-translate-y-0.5 focus-visible:outline-white",
    outlineRoyal: "border-2 border-royal/25 text-royal hover:border-royal hover:bg-royal hover:text-white hover:-translate-y-0.5 focus-visible:outline-royal",
  };

  const sizes = {
    sm: "px-4 py-2 text-xs sm:text-sm font-semibold",
    md: "px-6 py-2.5 sm:py-3 text-sm sm:text-base font-bold",
    lg: "px-7 py-3.5 sm:py-4 text-base sm:text-lg font-bold",
    xl: "px-9 py-4 sm:py-5 text-lg sm:text-xl font-extrabold",
  };

  const classes = `${baseStyles} ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}`;

  const handleClick = (e) => {
    // If it's a registration button or link, track it
    if (href?.includes('/register') || children?.toString().toLowerCase().includes('register')) {
      sendGAEvent('event', 'register_button_click', { button_location: href || 'unknown' });
    }

    if (onClick) {
      onClick(e);
    }
  };

  if (href) {
    return (
      <a href={href} className={classes} onClick={handleClick} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button onClick={handleClick} className={classes} {...props}>
      {children}
    </button>
  );
}
