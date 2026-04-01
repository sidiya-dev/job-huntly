import { Link } from "react-router-dom";
import React from "react";
import Spinner from "./Spinner";
import { useTranslation } from "react-i18next";

type ButtonVariants = "TEXT" | "PRIMARY" | "SECONDARY" | "OUTLINE";
type ButtonType = "button" | "submit" | "reset";

type ButtonProps = {
  children: React.ReactNode;
  variant: ButtonVariants;
  type?: ButtonType;
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
  isLoading?: boolean;
  to?: string;
};

const Button: React.FC<ButtonProps> = ({
  children,
  variant,
  type = "button",
  className = "",
  onClick,
  disabled = false,
  isLoading = false,
  to,
}) => {
  const { t } = useTranslation();
  let base = "px-6 py-3 font-medium transition-all text-center";
  const buttons = {
    TEXT: "text-primary hover:text-primary/80",
    PRIMARY: "bg-primary text-neutrals-10 hover:bg-primary/90",
    SECONDARY:
      "bg-neutrals-10 text-primary hover:shadow-lg hover:bg-neutrals-10/80 transition-all",
    OUTLINE: "text-primary border border-primary hover:bg-primary/50",
  };

  const combinedClasses = `${base} ${buttons[variant]} ${className} ${
    disabled ? "opacity-50 cursor-not-allowed" : ""
  }`;

  if (to) {
    return (
      <Link to={to} className={combinedClasses}>
        {children}
      </Link>
    );
  }

  const content = isLoading ? (
    <div className={`flex items-center gap-2`}>
      <Spinner />
      <span>{t("button.loading")}</span>
    </div>
  ) : (
    children
  );

  return (
    <button
      type={type}
      onClick={onClick}
      className={combinedClasses}
      disabled={disabled || isLoading}
      aria-disabled={disabled}
      aria-busy={isLoading}
    >
      {content}
    </button>
  );
};

export default Button;
