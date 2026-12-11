import { object } from "yup";

export const useResetPasswordValidationSchema = () => {
  const { email, password, passwordConfirmation } = useAuthValidationSchema();

  return {
    request: object({
      email: email(),
    }),
    update: object({
      password: password(),
      passwordConfirmation: passwordConfirmation(),
    }),
  };
};
