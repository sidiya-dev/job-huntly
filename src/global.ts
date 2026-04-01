import { useTranslation } from "react-i18next";
import type { MultilingualTextObjType, MultilingualTextType } from "./types";

export const getText = (text: MultilingualTextObjType) => {
  const { i18n } = useTranslation();
  const currentLang = i18n.language as MultilingualTextType;
  return text[currentLang];
};
