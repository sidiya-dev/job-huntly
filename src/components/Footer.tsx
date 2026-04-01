import Container from "./layouts/Container";
import { Link } from "react-router-dom";
import logo from "../assets/logo.svg";
import SubscribeForm from "../forms/SubscribeForm";
import Grid3Cols from "./layouts/Grid3Cols";
import { FiFacebook, FiLinkedin, FiMail, FiTwitter } from "react-icons/fi";
import { useTranslation } from "react-i18next";

const Footer = () => {
  const { t } = useTranslation();
  return (
    <footer className="bg-neutrals-100">
      <Container className="flex flex-col gap-10 py-10">
        <Grid3Cols>
          <div className="flex flex-col gap-4">
            <Link
              to="/"
              className={`flex items-center gap-2 relative z-10`}
            >
              <img src={logo} alt="website logo" />
              <span className="text-xl text-neutrals-0 dark:text-neutrals-10 font-bold">
                JobHuntly
              </span>
            </Link>
            <p className="text-neutrals-20">{t("footer.description")}</p>
          </div>

          <div className="flex gap-8">
            <div className="flex flex-col gap-4">
              <header className="font-bold text-neutrals-0">
                {t("footer.about")}
              </header>
              <ul className="flex flex-col gap-4 text-neutrals-20">
                {(
                  t("footer.aboutLinks", { returnObjects: true }) as string[]
                ).map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-4">
              <header className="font-bold text-neutrals-0">
                {t("footer.resources")}
              </header>
              <ul className="flex flex-col gap-4 text-neutrals-20">
                {(
                  t("footer.resourceLinks", { returnObjects: true }) as string[]
                ).map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <header className="font-bold text-neutrals-0">
              {t("footer.subscribeHeader")}
            </header>
            <p className="text-neutrals-20">{t("footer.subscribeText")}</p>
            <SubscribeForm className="flex-wrap"/>
          </div>
        </Grid3Cols>

        <hr className="border-neutrals-80" />

        <div className="flex flex-col md:flex-row gap-4 justify-between items-center text-neutrals-60">
          <p className="flex-1">
            &copy; 2025 JobHuntly. {t("footer.copyright")}
          </p>
          <ul className="flex gap-4 text-neutrals-10 flex-1 justify-end transition-all">
            {[FiFacebook, FiTwitter, FiLinkedin, FiMail].map((Icon, i) => (
              <li
                key={i}
                className="p-4 rounded-full bg-neutrals-80 text-xl hover:bg-neutrals-80/80"
              >
                <Icon />
              </li>
            ))}
          </ul>
        </div>
        <p className="flex-1 text-center text-neutrals-60">
          {t("footer.codedBy")}
        </p>
      </Container>
    </footer>
  );
};

export default Footer;
