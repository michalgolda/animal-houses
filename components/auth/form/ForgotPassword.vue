<template>
  <AuthMessage
    v-if="submitted"
    type="success"
    :text="$t('AuthFormForgotPassword.AuthMessage.text')"
  />
  <Form
    v-else
    :validation-schema="schemas.request"
    class="flex flex-col gap-4 normal-case"
    @submit="onSubmit"
  >
    <Field
      type="email"
      autocomplete="email"
      :label="$t('AuthFormForgotPassword.Field.email.label')"
      name="email"
    />
    <AuthMessage :text="error" />
    <ButtonPrimary
      type="submit"
      class="disabled:opacity-60"
      :disabled="loading"
    >
      {{ $t("AuthFormForgotPassword.ButtonPrimary.text") }}
    </ButtonPrimary>
  </Form>
</template>

<script setup lang="ts">
import { Form, type GenericObject } from "vee-validate";

const schemas = useResetPasswordValidationSchema();
const { loading, error, sendPasswordReset } = useAuth();

const submitted = ref(false);

const onSubmit = async (values: GenericObject) => {
  submitted.value = await sendPasswordReset(values.email);
};
</script>
