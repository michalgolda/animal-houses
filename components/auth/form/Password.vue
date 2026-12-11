<template>
  <Form
    :validation-schema="validationSchema"
    class="flex flex-col gap-4 normal-case"
    @submit="onSubmit"
  >
    <Field
      type="email"
      autocomplete="email"
      :label="$t('AuthFormPassword.Field.email.label')"
      name="email"
    />
    <Field
      type="password"
      autocomplete="current-password"
      :label="$t('AuthFormPassword.Field.password.label')"
      name="password"
    />
    <AuthMessage :text="error" />
    <ButtonPrimary
      type="submit"
      class="disabled:opacity-60"
      :disabled="loading"
    >
      {{ $t("AuthFormPassword.ButtonPrimary.text") }}
    </ButtonPrimary>
  </Form>
</template>

<script setup lang="ts">
import { Form, type GenericObject } from "vee-validate";

const validationSchema = useSignInValidationSchema();
const { loading, error, signInWithPassword } = useAuth();
const localePath = useLocalePath();

const onSubmit = async (values: GenericObject) => {
  if (await signInWithPassword(values.email, values.password)) {
    await navigateTo(localePath("products"));
  }
};
</script>
