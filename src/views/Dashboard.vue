<template>
  <BaseLayout>
    <template #default>
      <div>Welcome to the Admin Dashboard!</div>
    </template>
  </BaseLayout>
</template>

<script setup>
import BaseLayout from "./BaseLayout.vue";
</script>

<style scoped>
.logo {
  height: 32px;
  margin: 16px;
  background: rgba(255, 255, 255, 0.3);
}

.user-account {
  margin-right: 24px;
}
</style>
