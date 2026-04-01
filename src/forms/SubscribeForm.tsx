import { useForm } from "react-hook-form";
import Button from "../components/Button";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslation } from "react-i18next";

const subscribeSchema = z.object({
  email: z.string().email().max(50, "email must be under 50 characters"),
});

type SubscribeFormType = z.infer<typeof subscribeSchema>;

const SubscribeForm = ({ className = "" }) => {
  const { t } = useTranslation();

  const {
    register,
    formState: { errors, isSubmitting },
    handleSubmit,
  } = useForm<SubscribeFormType>({
    resolver: zodResolver(subscribeSchema),
  });

  const onSubmit = handleSubmit(async (data: SubscribeFormType) => {
    await new Promise((resolve) => setTimeout(resolve, 3000));
    console.log(data);
  });

  return (
    <form onSubmit={onSubmit} className={`flex items-start gap-2 ${className}`}>
      <div className="flex flex-col flex-1">
        <input
          type="email"
          id="email"
          autoComplete="email"
          placeholder={t("footer.subscribePlaceholder")}
          className="px-3 py-3 hover:outline-none focus:outline-none text-xs"
          {...register("email")}
        />
        {errors.email && (
          <p className="text-red-500 mt-1">{errors.email.message}</p>
        )}
      </div>
      <Button
        type="submit"
        variant="PRIMARY"
        className="text-xs"
        isLoading={isSubmitting}
        disabled={isSubmitting}
      >
        {t("footer.subscribeBtn")}
      </Button>
    </form>
  );
};

export default SubscribeForm;
