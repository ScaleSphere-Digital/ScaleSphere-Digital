"use client";
import { forwardRef, useState } from "react";
import { cn } from "@/lib/utils";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className, id, ...props }, ref) => {
    const [focused, setFocused] = useState(false);
    const inputId = id || label.toLowerCase().replace(/\s+/g, "-");

    return (
      <div className="relative">
        <input
          ref={ref}
          id={inputId}
          className={cn(
            "peer w-full bg-navy-mid border rounded-lg px-4 pt-6 pb-2 text-white placeholder-transparent focus:outline-none focus:border-teal transition-colors duration-200",
            error ? "border-coral" : "border-white/10 hover:border-white/20",
            className
          )}
          placeholder={label}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          {...props}
        />
        <label
          htmlFor={inputId}
          className={cn(
            "absolute left-4 transition-all duration-200 pointer-events-none text-blue-grey",
            focused || (props.value && String(props.value).length > 0)
              ? "top-2 text-xs text-teal"
              : "top-4 text-sm"
          )}
        >
          {label}
        </label>
        {error && <p className="mt-1 text-xs text-coral">{error}</p>}
      </div>
    );
  }
);
Input.displayName = "Input";
export default Input;
