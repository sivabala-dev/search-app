import React, { forwardRef } from "react";

export const Button = forwardRef(
  ({ variant = "primary", size = "md", isLoading, children, ...props }, ref) => {

    const variants = {
      primary: "bg-blue-500 text-white",
      secondary: "bg-gray-500 text-white",
      ghost: "border",
      danger: "bg-red-500 text-white",
    };

    const sizes = {
      sm: "px-2 py-1 text-sm",
      md: "px-4 py-2",
      lg: "px-6 py-3 text-lg",
    };

    return (
      <button
        ref={ref}
        disabled={isLoading || props.disabled}
        className={`${variants[variant]} ${sizes[size]} rounded`}
        {...props}
      >
        {isLoading ? "Loading..." : children}
      </button>
    );
  }
);