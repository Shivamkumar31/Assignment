import React, { useState } from "react";
import clsx from "clsx";

export interface InputFieldProps {
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  placeholder?: string;
  helperText?: string;
  errorMessage?: string;
  disabled?: boolean;
  invalid?: boolean;
  variant?: "filled" | "outlined" | "ghost";
  size?: "sm" | "md" | "lg";
  type?: "text" | "password";
  clearable?: boolean;
}

const sizeClasses = {
  sm: "px-20 py-10 text-sm",
  md: "px-30 py-20 text-base",
  lg: "px-40 py-30 text-lg",
};

const variantClasses = {
  filled:
    "bg-gray-100 border border-transparent focus:ring-2 focus:ring-blue-500",
  outlined:
    "border border-gray-300 bg-white focus:ring-2 focus:ring-blue-500",
  ghost: "border-0 bg-transparent focus:ring-2 focus:ring-blue-500",
};

export const InputField: React.FC<InputFieldProps> = ({
  value,
  onChange,
  label,
  placeholder,
  helperText,
  errorMessage,
  disabled,
  invalid,
  variant = "outlined",
  size = "md",
  type = "text",
  clearable = false,
}) => {
  const [localValue, setLocalValue] = useState(value || "");
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLocalValue(e.target.value);
    onChange?.(e);
  };

  return (
    <div className="flex flex-col gap-1 w-full">
      {label && (
        <label className="text-sm font-medium text-gray-700">
          {label}
        </label>
      )}
      <div className="relative">
        <input
          type={type === "password" && showPassword ? "text" : type}
          value={localValue}
          onChange={handleChange}
          placeholder={placeholder}
          disabled={disabled}
          aria-invalid={invalid}
          className={clsx(
            "rounded-lg w-full outline-none transition-all duration-200",
            "placeholder-gray-4000 placeholder:text-base", // bigger placeholder
            "focus:scale-[1.02] focus:shadow-md",
            sizeClasses[size],
            variantClasses[variant],
            disabled && "opacity-50 cursor-not-allowed",
            invalid && "border-red-500 focus:ring-red-500"
          )}
        />

        {/* Clear button */}
        {clearable && localValue && (
          <button
            type="button"
            className="absolute right-9 top-1/2 -translate-y-1/2 text-blue-800 hover:text-red-500 transition-colors"
            onClick={() => setLocalValue("")}
          >
            Clear
          </button>
        )}

        {/* Password toggle */}
        {type === "password" && (
          <button
            type="button"
            className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-blue-500 transition-colors text-sm"
            onClick={() => setShowPassword((prev) => !prev)}
          >
            {showPassword ? "🙈" : "👁️"}
          </button>
        )}
      </div>

      {/* Helper / Error text */}
      {invalid && errorMessage ? (
        <span className="text-xs text-red-500 animate-pulse">{errorMessage}</span>
      ) : (
        helperText && (
          <span className="text-xs text-gray-500">{helperText}</span>
        )
      )}
    </div>
  );
};
