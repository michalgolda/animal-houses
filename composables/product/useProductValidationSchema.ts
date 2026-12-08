import { object, string, number, array } from "yup";

export const useProductValidationSchema = () => {
  const { t } = useI18n();
  const attributeStorage = useAttributeStorage();
  const attributesCount = attributeStorage.entities.value.length;

  const required = () => t("ProductValidationSchema.required");
  const typeError = () => t("ProductValidationSchema.number.type_error");
  const numberMin = ({ min }) =>
    t("ProductValidationSchema.number.min", { min });
  const numberMax = ({ max }) =>
    t("ProductValidationSchema.number.max", { max });
  const attributesMin = () =>
    t("ProductValidationSchema.attributes.min", { min: attributesCount });

  const properties = {
    name: string()
      .min(10, ({ min }) => t("ProductValidationSchema.name.min", { min }))
      .max(50, ({ max }) => t("ProductValidationSchema.name.max", { max }))
      .required(required),
    description: string(),
    price: number()
      .typeError(typeError)
      .min(1, numberMin)
      .max(9999, numberMax)
      .required(required),
    quantity: number()
      .typeError(typeError)
      .min(0, numberMin)
      .max(9999, numberMax)
      .required(required),
    attributes: array()
      .min(attributesCount, attributesMin)
      .required(attributesMin),
  };

  attributeStorage.entities.value.forEach((attribute) => {
    properties[attribute.name] = string().required(required);
  });

  return object(properties);
};
