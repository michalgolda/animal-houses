<template>
  <div v-if="sentTo" class="flex flex-col gap-4 normal-case">
    <AuthMessage
      type="success"
      :text="$t('AuthFormMagicLink.AuthMessage.text')"
    />
    <ButtonText type="button" @click="sentTo = null">
      {{ $t("AuthFormMagicLink.ButtonText.text") }}
    </ButtonText>
  </div>
  <Form
    v-else
    :validation-schema="validationSchema"
    class="flex flex-col gap-4 normal-case"
    @submit="onSubmit"
  >
    <Field
      type="email"
      autocomplete="email"
      :label="$t('AuthFormMagicLink.Field.email.label')"
      name="email"
    />
    <AuthMessage :text="error" />
    <ButtonPrimary
      type="submit"
      class="disabled:opacity-60"
      :disabled="loading"
    >
      {{ $t("AuthFormMagicLink.ButtonPrimary.text") }}
    </ButtonPrimary>
  </Form>
</template>

<script setup lang="ts">
import { Form, type GenericObject } from "vee-validate";
import { object } from "yup";

const { email } = useAuthValidationSchema();
const validationSchema = object({ email: email() });

const { loading, error, sendMagicLink } = useAuth();

const sentTo = ref<string | null>(null);

const onSubmit = async (values: GenericObject) => {
  if (await sendMagicLink(values.email)) {
    sentTo.value = values.email;
  }
};
</script>
