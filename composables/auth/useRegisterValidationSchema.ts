import { object } from "yup";

export const useRegisterValidationSchema = () => {
  const { email, password, passwordConfirmation } = useAuthValidationSchema();

  return object({
    email: email(),
    password: password(),
    passwordConfirmation: passwordConfirmation(),
  });
};
