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
  const baseStyles = "inline-flex items-center justify-center font-bold rounded-full transition-all duration-300 cursor-pointer text-center select-none active:scale-[0.98]";
  
  const variants = {
    primary: "bg-[#9be600] text-[#032b17] hover:bg-[#a8f000] hover:shadow-xl hover:shadow-[#9be600]/30 hover:-translate-y-0.5",
    emerald: "bg-[#064e2b] text-white hover:bg-[#095f36] border border-[#9be600]/30 hover:shadow-xl hover:shadow-[#064e2b]/40 hover:-translate-y-0.5",
    secondary: "bg-white text-[#032b17] hover:bg-[#f4fbf0] hover:shadow-lg hover:-translate-y-0.5",
    outline: "border-2 border-white/80 text-white hover:bg-white hover:text-[#032b17] backdrop-blur-sm hover:-translate-y-0.5",
    outlineLime: "border-2 border-[#9be600] text-[#9be600] hover:bg-[#9be600] hover:text-[#032b17] hover:-translate-y-0.5",
    outlineGreen: "border-2 border-[#9be600] text-[#9be600] hover:bg-[#9be600] hover:text-[#032b17]",
    outlineBlue: "border-2 border-white/80 text-white hover:bg-white hover:text-[#032b17]",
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
