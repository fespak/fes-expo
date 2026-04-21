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
  const baseStyles = "inline-flex items-center justify-center font-semibold rounded-full transition-all duration-300 cursor-pointer";
  
  const variants = {
    primary: "bg-[#9bc65d] text-white hover:bg-[#8ab54d] hover:shadow-lg hover:shadow-[#9bc65d]/30",
    secondary: "bg-[#3f8dcd] text-white hover:bg-[#2d7ab8] hover:shadow-lg hover:shadow-[#3f8dcd]/30",
    outline: "border-2 border-white text-white hover:bg-white hover:text-[#3f8dcd]",
    outlineGreen: "border-2 border-[#9bc65d] text-[#9bc65d] hover:bg-[#9bc65d] hover:text-white",
    outlineBlue: "border-2 border-[#3f8dcd] text-[#3f8dcd] hover:bg-[#3f8dcd] hover:text-white",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
    xl: "px-10 py-5 text-xl",
  };

  const classes = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

  const handleClick = (e) => {
    // If it's a registration button or link, track it
    if (href?.includes('/register') || children?.toString().toLowerCase().includes('register')) {
      sendGAEvent('event', 'register_button_click', { button_location: href || 'unknown' });
    }
    
    // Call original onClick if provided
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
