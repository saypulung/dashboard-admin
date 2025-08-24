<template>
  <div class="login-container">
    <a-card
      title="Login"
      class="login-card">
      <a-form
        :colon="false"
        layout="vertical"
        @submit.prevent="handleLogin">
        <a-form-item label="Username">
          <a-input
            v-model:value="username"
            placeholder="Enter your username" />
        </a-form-item>
        <a-form-item label="Password">
          <a-input-password
            v-model:value="password"
            placeholder="Enter your password"
          />
        </a-form-item>
        <a-form-item>
          <a-button
            type="primary"
            html-type="submit"
            block>
            Login
          </a-button>
        </a-form-item>
      </a-form>
    </a-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import apiClient from "../api/client";

const username = ref("");
const password = ref("");

function handleLogin() {
  apiClient.get('/security/authentication/login').then(response => {
    // Handle successful login
    if (username.value && password.value) {
      // Example: redirect to dashboard
      window.location.href = "/";
    }
  }).catch(error => {
    // Handle login error
    console.error("Login failed:", error);
  });
}
</script>

<style scoped>
.login-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f0f2f5;
}
.login-card {
  width: 350px;
}
</style>
