import { FiChevronDown, FiChevronUp, FiMenu, FiX } from "react-icons/fi";
import logo from "../assets/logo.svg";
import { useEffect, useState } from "react";
import Button from "./Button";
import { Link, NavLink } from "react-router-dom";
import Container from "./layouts/Container";
import { useTranslation } from "react-i18next";

type Lang = "en" | "ar" | "fr";

const langs: Record<Lang, string> = {
  en: "English",
  ar: "العربية",
  fr: "Français",
};

const Header = ({ className = "" }) => {
  const { t, i18n } = useTranslation();

  const isRtl = i18n.language === "ar";
  const currentLang = langs[i18n.language as Lang];

  const [isActive, setIsActive] = useState<boolean>(false);
  const [isLangActive, setIsLangActive] = useState<boolean>(false);
  const isNotLangActiveStyles = "opacity-0 scale-0 pointer-event-none";

  const ArrowIcon = isLangActive ? FiChevronUp : FiChevronDown;
  const Icon = isActive ? FiX : FiMenu;

  const onClick = () => {
    setIsActive(() => !isActive);
  };

  useEffect(() => {
    document.body.style.overflow = isActive ? "hidden" : "auto";
  }, [isActive]);

  return (
    <Container as="header" className={`py-4 ${className}`}>
      <div className="flex justify-end pb-3 bg-">
        <div
          className={` relative text-neutrals-80 dark:text-neutrals-10 text-sm z-50`}
        >
          <button
            onClick={() => setIsLangActive((isLangActive) => !isLangActive)}
            className={`flex items-center gap-1 `}
          >
            {currentLang} <ArrowIcon className="text-xl" />
          </button>
          <ul
            className={`${
              !isLangActive ? isNotLangActiveStyles : ""
            } absolute top-7 flex flex-col gap-2 p-4 border border-borderLight rounded-lg bg-neutrals-10 dark:bg-neutrals-100 shadow-lg lg:shadow-none transition-all
                  ${isRtl ? "flex-row-reverse left-0" : "right-0"}
                `}
          >
            <li
              data-lang="ar"
              className="cursor-pointer"
              onClick={() => {
                i18n.changeLanguage("ar");
                setIsLangActive(false);
              }}
            >
              العربية
            </li>
            <li
              data-lang="en"
              className="cursor-pointer"
              onClick={() => {
                i18n.changeLanguage("en");
                setIsLangActive(false);
              }}
            >
              English
            </li>
            <li
              data-lang="fr"
              className="cursor-pointer"
              onClick={() => {
                i18n.changeLanguage("fr");
                setIsLangActive(false);
              }}
            >
              Français
            </li>
          </ul>
        </div>
      </div>
      <nav className={`flex items-center justify-between lg:justify-normal`}>
        <Link
          to="/"
          className={`flex items-center gap-2 relative z-10 ${
            isRtl ? "ml-12" : "mr-12"
          }`}
        >
          <img src={logo} alt="website logo" />
          <span className="text-xl text-neutrals-100 dark:text-neutrals-10 font-bold">
            JobHuntly
          </span>
        </Link>
        <div
          id="menu"
          role="menu"
          hidden
          className={`${
            isRtl ? "flex-row-reverse left-4" : "right-4"
          } absolute top-20  flex flex-col gap-6 flex-1 bg-neutrals-10 dark:bg-neutrals-100 md:bg-transparent shadow-lg md:shadow-none border border-borderLight rounded-lg px-6 py-3 md:static md:flex-row md:items-center md:justify-between md:border-none md:p-0 md:opacity-100 md:translate-y-0 md:pointer-events-auto transition-all duration-300 z-20 ${
            isActive
              ? "opacity-100 translate-y-0 shadow-lg"
              : "opacity-0 -translate-y-4 pointer-events-none"
          }`}
        >
          <ul className="flex flex-col gap-6 text-neutrals-80 dark:text-neutrals-10 font-medium md:flex-row md:items-center">
            <li>
              <NavLink
                role="menuitem"
                to={"/jobs"}
                className={({ isActive }) =>
                  `${
                    isActive ? "text-primary border-b-4 border-b-primary" : ""
                  } md:pb-[28px]`
                }
                end
              >
                {t("header.links.find-jobs")}
              </NavLink>
            </li>
            <li>
              <NavLink
                to={"/companies"}
                className={({ isActive }) =>
                  `${
                    isActive ? "text-primary border-b-4 border-b-primary" : ""
                  } md:pb-[28px]`
                }
                end
              >
                {t("header.links.browse-companies")}
              </NavLink>
            </li>
          </ul>
          <div className="flex flex-col gap-4 capitalize md:flex-row md:items-center">
            <Button variant="TEXT" to="/login">
              {t("header.auth.login")}
            </Button>
            <div className="bg-neutrals-100 dark:bg-neutrals-10 w-full h-px md:w-px md:h-12"></div>
            <Button variant="PRIMARY" to="/register">
              {t("header.auth.sign-up")}
            </Button>
          </div>
        </div>
        <Icon
          aria-controls="menu"
          aria-expanded="true"
          aria-haspopup="true"
          className="text-neutrals-100 dark:text-neutrals-10 text-2xl font-bold cursor-pointer md:hidden z-20 shadow-sm"
          onClick={onClick}
        />
      </nav>
      <div
        className={`absolute top-0 left-0 w-full h-[calc(100vh_+_50px)] bg-neutrals-100 z-10 ${
          isActive ? "opacity-35" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => {
          setIsActive(false);
          setIsLangActive(false);
        }}
      ></div>
    </Container>
  );
};

export default Header;
