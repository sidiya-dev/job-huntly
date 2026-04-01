import { useTranslation } from "react-i18next";
import paintLine from "../../../assets/paint-line.svg";
import Container from "../../../components/layouts/Container";
import SearchJobForm from "../../../forms/SearchJobForm";

const Hero = () => {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === "ar"

  return (
    <section className="-mt-28 pt-36 pb-12 lg:pb-24 bg-lightGray dark:bg-transparent lg:[clip-path:polygon(0_0,100%_0,100%_calc(100%-180px),calc(100%-350px)_100%,0_100%)]">
      <Container className="flex flex-col gap-5">
        <div className="max-w-sm">
          <h1 className="text-6xl text-neutrals-100 dark:text-white font-bold leading-tight">
            {t("home.hero.title.label")}{" "}
            <span className="text-accents-blue">
              {t("home.hero.title.hight-light")}
            </span>
          </h1>
          <img src={paintLine} alt="" className={`${isRtl? "rotate-180": ""}`}/>
        </div>
        <p className="text-xl text-neutrals-60 max-w-[450px]">
          {t("home.hero.sub-title")}
        </p>
        <div className="flex flex-col gap-2">
          <SearchJobForm
            className="max-w-screen-md"
            popularSearches={t("home.hero.popular-searches")}
          />
        </div>
      </Container>
    </section>
  );
};

export default Hero;
