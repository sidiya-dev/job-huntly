import { useTranslation } from "react-i18next";
import { Outlet } from "react-router";

const App = () => {
  const { i18n } = useTranslation();
  const isRtl = i18n.language === "ar";

  return (
    <div dir={isRtl ? "rtl" : "ltr"}>
      <Outlet />
    </div>
  );
};

export default App;
