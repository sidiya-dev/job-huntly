import vodafone from "../../../assets/vodafone.svg";
import intel from "../../../assets/intel.svg";
import tesla from "../../../assets/tesla.svg";
import amd from "../../../assets/amd.svg";
import talkit from "../../../assets/talkit.svg";
import Container from "../../../components/layouts/Container";
import { useTranslation } from "react-i18next";

export const CompaniesWeHelped = () => {

  const { t, i18n } = useTranslation()

  const isRtl =i18n.language === "ar"

  const companiesImgs = [vodafone, intel, tesla, amd, talkit];

  const duplicatedImgs = [...companiesImgs, ...companiesImgs];

  return (
    <section className="border-y border-black dark:border-none mb-12">
      <Container className="py-10">
        <p className="mb-10 text-lg font-normal text-neutrals-60">
          {t("home.companies-we-help")}
        </p>
        <div className="overflow-hidden relative group">
          <div className={`flex w-max gap-24 group-hover:pause-animation ${isRtl? "animate-scroll-x-rtl" : "animate-scroll-x"}`}>
            {duplicatedImgs.map((src, index) => (
              <img
                key={index}
                src={src}
                alt={`company-${index}`}
                className="h-7 flex-shrink-0 brightness-0 dark:brightness-100"
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};
