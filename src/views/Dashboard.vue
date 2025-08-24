<template>
  <BaseLayout>
    <template #default>
      <div>Welcome to the Admin Dashboard!</div>
      Count: {{ exampleStore.count }}
      <a-button @click="exampleStore.increment">Increment</a-button>
    </template>
  </BaseLayout>
</template>

<script setup>
import BaseLayout from "./BaseLayout.vue";
import { useExampleStore } from '../stores/example';

const exampleStore = useExampleStore();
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
