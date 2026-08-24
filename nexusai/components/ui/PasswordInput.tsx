"use client";

import { useState, forwardRef } from "react";
import { Eye, EyeSlash } from "@phosphor-icons/react";

interface PasswordInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
  ({ label, error, id, ...props }, ref) => {
    const [visible, setVisible] = useState(false);

    return (
      <div className="flex flex-col gap-1.5">
        <label htmlFor={id} className="text-sm font-medium text-[rgb(var(--color-text-muted))]">
          {label}
        </label>
        <div className="relative">
          <input
            ref={ref}
            id={id}
            type={visible ? "text" : "password"}
            autoComplete={props.name === "confirmPassword" ? "new-password" : props.name === "password" && props["aria-label"] === "new" ? "new-password" : "current-password"}
            className={`w-full px-4 py-3 pr-12 rounded-xl bg-[rgb(var(--color-surface))] border text-white placeholder:text-[rgb(var(--color-text-subtle))] text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-accent))] focus:border-transparent ${
              error
                ? "border-red-500/60"
                : "border-[rgb(var(--color-border))] hover:border-white/20"
            }`}
            {...props}
          />
          <button
            type="button"
            onClick={() => setVisible((v) => !v)}
            aria-label={visible ? "Hide password" : "Show password"}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[rgb(var(--color-text-subtle))] hover:text-white transition-colors p-1 rounded"
          >
            {visible ? <EyeSlash size={18} /> : <Eye size={18} />}
          </button>
        </div>
        {error && (
          <p role="alert" className="text-xs text-red-400 mt-0.5">
            {error}
          </p>
        )}
      </div>
    );
  }
);
PasswordInput.displayName = "PasswordInput";

export default PasswordInput;
