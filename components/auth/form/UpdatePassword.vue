<template>
  <div v-if="submitted" class="flex flex-col gap-y-2 normal-case">
    <AuthMessage
      type="success"
      :text="$t('AuthFormUpdatePassword.AuthMessage.text.success')"
    />
    <NuxtLink
      :to="localePath('login')"
      class="text-sm text-secondary underline"
    >
      {{ $t("AuthFormUpdatePassword.NuxtLink.text.signIn") }}
    </NuxtLink>
  </div>
  <div v-else-if="!user" class="flex flex-col gap-y-2 normal-case">
    <AuthMessage
      :text="$t('AuthFormUpdatePassword.AuthMessage.text.noSession')"
    />
    <NuxtLink
      :to="localePath('forgot-password')"
      class="text-sm text-secondary underline"
    >
      {{ $t("AuthFormUpdatePassword.NuxtLink.text.requestNewLink") }}
    </NuxtLink>
  </div>
  <Form
    v-else
    :validation-schema="schemas.update"
    class="flex flex-col gap-4 normal-case"
    @submit="onSubmit"
  >
    <Field
      type="password"
      autocomplete="new-password"
      :label="$t('AuthFormUpdatePassword.Field.password.label')"
      name="password"
    />
    <Field
      type="password"
      autocomplete="new-password"
      :label="$t('AuthFormUpdatePassword.Field.passwordConfirmation.label')"
      name="passwordConfirmation"
    />
    <AuthMessage :text="error" />
    <ButtonPrimary
      type="submit"
      class="disabled:opacity-60"
      :disabled="loading"
    >
      {{ $t("AuthFormUpdatePassword.ButtonPrimary.text") }}
    </ButtonPrimary>
  </Form>
</template>

<script setup lang="ts">
import { Form, type GenericObject } from "vee-validate";

const schemas = useResetPasswordValidationSchema();
const { user, loading, error, updatePassword, signOut } = useAuth();
const localePath = useLocalePath();

const submitted = ref(false);

const onSubmit = async (values: GenericObject) => {
  if (await updatePassword(values.password)) {
    // The recovery link signed the user in; sign out so they can use the
    // login page (guest-only) with the new password.
    await signOut();
    submitted.value = true;
  }
};
</script>
