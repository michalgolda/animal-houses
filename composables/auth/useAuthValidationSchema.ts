import { string, ref as yupRef } from "yup";

export const PASSWORD_MIN_LENGTH = 6;

// Shared field rules for the per-flow auth schemas
// (useSignInValidationSchema, useRegisterValidationSchema, ...).
export const useAuthValidationSchema = () => {
  const { t } = useI18n();

  const required = () => t("AuthValidationSchema.required");

  const email = () =>
    string().email(t("AuthValidationSchema.email")).required(required);

  const password = () =>
    string()
      .min(PASSWORD_MIN_LENGTH, ({ min }) =>
        t("AuthValidationSchema.password.min", { min }),
      )
      .required(required);

  const passwordConfirmation = () =>
    string()
      .oneOf([yupRef("password")], t("AuthValidationSchema.password.match"))
      .required(required);

  return { required, email, password, passwordConfirmation };
};
