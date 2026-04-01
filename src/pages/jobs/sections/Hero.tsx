import { useTranslation } from "react-i18next";
import paintLine from "../../../assets/paint-line.svg";
import Container from "../../../components/layouts/Container";
import SearchJobForm from "../../../forms/SearchJobForm";

const Hero = () => {
  const {t} = useTranslation();
  return (
    <section className="bg-lightGray dark:bg-neutrals-100 py-16">
      <Container className="flex flex-col gap-8">
        <h1 className="text-5xl font-bold text-neutrals-100 dark:text-neutrals-0 leading-tight text-center">
          Find your{" "}
          <span className="relative text-accents-blue inline-block">
            Dream Job
            <img
              src={paintLine}
              alt=""
              className="absolute left-0 bottom-0 w-full translate-y-2 pointer-events-none select-none"
            />
          </span>
        </h1>
        <p className="text-neutrals-60 text-center">Find your next career at companies like HubSpot, Nike, and Dropbox</p>
        <SearchJobForm popularSearches={t("home.hero.popular-searches")} separator={true}/>
      </Container>
    </section>
  );
};

export default Hero;
