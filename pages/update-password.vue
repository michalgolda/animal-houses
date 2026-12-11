<template>
  <AuthCard :title="$t('page.updatePassword.name')">
    <AuthFormUpdatePassword />
  </AuthCard>
</template>

<script setup lang="ts">
useHead({
  title: () => `Animal-Houses - ${$t("page.updatePassword.name")}`,
});
</script>
