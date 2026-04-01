import { CiSearch } from "react-icons/ci";
import { IoLocationOutline } from "react-icons/io5";
import Button from "../components/Button";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslation } from "react-i18next";
import { useEffect, useMemo } from "react";

const SearchJobForm = ({
  separator = false,
  className = "",
  popularSearches,
}: {
  popularSearches: string;
  className?: string;
  separator?: boolean;
}) => {
  const { t, i18n } = useTranslation();

  const searchSchema = useMemo(
    () =>
      z.object({
        keyword: z.string().min(2, { message: t("search-form.errors.keywordRequired") }),
        location: z.string().min(1, { message: t("search-form.errors.locationRequired") }),
      }),
    [i18n.language, t]
  );

  const {
    register,
    formState: { errors, isSubmitting },
    handleSubmit,
    reset,
  } = useForm({
    resolver: zodResolver(searchSchema),
  });

  useEffect(() => {
    reset({}, { keepValues: true, keepDirty: true} );
  }, [i18n.language, reset]);

  const onSubmit = async (data: any) => {
    console.log("Form Submitted:", data);
    await new Promise((resolve) => setTimeout(resolve, 3000));
    console.log("Done submitting!");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className={`flex flex-col gap-6 md:flex-row md:justify-between md:items-center bg-neutrals-0 p-4 shadow-md ${className}`}>
        <div className="flex-1">
          <div className="flex items-center gap-2 ">
            <CiSearch className="text-2xl" />
            <input
              type="text"
              placeholder={t("search-form.keyword")}
              className="pr-4 py-2 bg-transparent border-b border-borderLight placeholder:text-neutrals-60 focus:outline-none w-full"
              {...register("keyword")}
            />
          </div>
          {errors.keyword && <p className="text-red-500">{errors.keyword.message}</p>}
        </div>

        {separator && <span className="hidden md:block w-px h-12 bg-borderLight"></span>}

        <div className="flex-1">
          <div className="flex items-center gap-2">
            <IoLocationOutline className="text-2xl" />
            <select
              className="pr-4 py-2 bg-transparent border-b border-borderLight placeholder:text-neutrals-60 focus:outline-none w-full"
              {...register("location")}
            >
              <option value="">Select a country</option>
              <option value="usa">USA</option>
              <option value="palestine">Palestine</option>
            </select>
          </div>
          {errors.location && <p className="text-red-500">{errors.location.message}</p>}
        </div>

        <Button
          variant="PRIMARY"
          type="submit"
          className="h-fit"
          isLoading={isSubmitting}
          disabled={isSubmitting}
        >
          {t("search-form.button-label")}
        </Button>
      </div>
      <p className="text-neutrals-60 mt-2">{popularSearches}</p>
    </form>
  );
};

export default SearchJobForm;
