import { array, object, string } from "yup";

export const useAttributeValidationSchema = () => {
  const { t } = useI18n();

  return object({
    name: string()
      .min(3, ({ min }) => t("AttributeValidationSchema.name.min", { min }))
      .max(20, ({ max }) => t("AttributeValidationSchema.name.max", { max }))
      .required(() => t("AttributeValidationSchema.required")),
    type: string().required(() => t("AttributeValidationSchema.required")),
    values: array()
      .min(1, () => t("AttributeValidationSchema.values.min"))
      .required(() => t("AttributeValidationSchema.values.min")),
  });
};
