import type { IconType } from "react-icons";

export type MultilingualTextObjType = { en: string; ar: string; fr: string };
export type MultilingualTextType = "en" | "ar" | "fr"
export type CategoryType = {
    icon: IconType;
    name: string;
    jobs: number;
};
export type FeaturedJobType = {
    companyLogo: string;
    companyName: string;
    jobTitle: string;
    location: string;
    jobType: string;
    description: string;
    categories: { label: string, color: ButtonVariants }[];
}
export type LatestJobType = {
    logo: string;
    company: string;
    title: string;
    location: string;
    employmentType: { label: string, color: ButtonVariants };
    categories: { label: string, color: ButtonVariants }[];
}
export type ButtonVariants = "YELLOW" | "GREEN" | "PRIMARY" | "RED";