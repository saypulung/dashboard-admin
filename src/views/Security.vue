<template>
  <BaseLayout>
    <template #default>
      <div>Security Settings Page</div>
      Count: {{ exampleStore.count }}
    </template>
  </BaseLayout>
</template>

<script setup>
import BaseLayout from "./BaseLayout.vue";
import { useExampleStore } from '../stores/example';

const exampleStore = useExampleStore();
// Security page logic
</script>
