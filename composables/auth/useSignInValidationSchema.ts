import { object, string } from "yup";

export const useSignInValidationSchema = () => {
  const { required, email } = useAuthValidationSchema();

  return object({
    email: email(),
    password: string().required(required),
  });
};
