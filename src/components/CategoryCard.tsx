import { FiArrowRight } from "react-icons/fi";
import type { CategoryType } from "../types";
import { useTranslation } from "react-i18next";



type JobCardProps = {
  category: CategoryType;
  className?: string;
};

const JobCard = ({ category, className }: JobCardProps) => {
  const Icon = category.icon;
  const {t, i18n} = useTranslation()
  const currentLang = i18n.language;
  const Rtl = currentLang === "ar";
  return (
    <div
      className={`flex flex-col gap-4 p-6 dark:bg-white border dark:border-none border-borderLight hover:bg-primary group transition-all duration-300 cursor-pointer ${className}`}
    >
      <Icon className="text-4xl text-primary group-hover:text-white mb-4" />
      <h3 className="text-2xl font-semibold text-neutrals-100 group-hover:text-white">{category.name}</h3>
      <p className="flex items-center gap-2 text-neutrals-60 group-hover:text-white">
        <span>{category.jobs} {t("category-card.job")}</span>{" "}
        <FiArrowRight className={`text-black group-hover:text-white ${Rtl? "rotate-180" : ""}`} />
      </p>
    </div>
  );
};

export default JobCard;
