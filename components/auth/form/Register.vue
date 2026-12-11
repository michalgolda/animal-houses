<template>
  <AuthMessage
    v-if="submitted"
    type="success"
    :text="$t('AuthFormRegister.AuthMessage.text')"
  />
  <Form
    v-else
    :validation-schema="validationSchema"
    class="flex flex-col gap-4 normal-case"
    @submit="onSubmit"
  >
    <Field
      type="email"
      autocomplete="email"
      :label="$t('AuthFormRegister.Field.email.label')"
      name="email"
    />
    <Field
      type="password"
      autocomplete="new-password"
      :label="$t('AuthFormRegister.Field.password.label')"
      name="password"
    />
    <Field
      type="password"
      autocomplete="new-password"
      :label="$t('AuthFormRegister.Field.passwordConfirmation.label')"
      name="passwordConfirmation"
    />
    <AuthMessage :text="error" />
    <ButtonPrimary
      type="submit"
      class="disabled:opacity-60"
      :disabled="loading"
    >
      {{ $t("AuthFormRegister.ButtonPrimary.text") }}
    </ButtonPrimary>
  </Form>
</template>

<script setup lang="ts">
import { Form, type GenericObject } from "vee-validate";

const validationSchema = useRegisterValidationSchema();
const { loading, error, signUp } = useAuth();

const submitted = ref(false);

const onSubmit = async (values: GenericObject) => {
  submitted.value = await signUp(values.email, values.password);
};
</script>
