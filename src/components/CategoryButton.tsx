import type { ButtonVariants } from "../types";



type ButtonProps = {
  children: React.ReactNode;
  variant: ButtonVariants;
  className?: string;
};
const CategoryButton = ({variant, children, className} : ButtonProps) => {
    let base = "px-4 py-1 font-medium text-[10px] rounded-xl w-fit";
  const buttons = {
    YELLOW: "text-accents-yellow bg-accents-yellow/20",
    GREEN: "text-accents-green bg-accents-green/20",
    PRIMARY: "text-accents-primary bg-accents-primary/20",
    RED: "text-accents-red bg-accents-red/20"
  };
  const combinedClasses = `${base} ${buttons[variant]} ${className}`;
  return (
    <div className={`${combinedClasses} ${className}`}>{children}</div>
  )
}

export default CategoryButton