import { FiArrowRight } from "react-icons/fi";
import Button from "./Button";
import { useTranslation } from "react-i18next";

export type SectionHeaderProps = {
  label: string;
  hightLight: string;
  linkLabel: string;
  linkTo: string;
  className?: string;
};

const SectionHeader = ({
  label,
  hightLight,
  className,
  linkLabel,
  linkTo,
}: SectionHeaderProps) => {
  const {i18n} = useTranslation()
    const currentLang = i18n.language;
    const Rtl = currentLang === "ar";
    
  return (
    <header className={`flex items-center justify-between ${className}`}>
      <h2 className="text-xl sm:text-4xl text-neutrals-100 font-bold dark:text-white">
        {label} <span className="text-accents-blue">{hightLight}</span>
      </h2>
      <Button variant="TEXT" to={linkTo} className="pr-0">
        <div className="flex items-center gap-2">
          <span className="text-sm sm:text-lg">{linkLabel}</span>
          <FiArrowRight className={`${Rtl? "rotate-180" : ""}`}/>
        </div>
      </Button>
    </header>
  );
};

export default SectionHeader;
