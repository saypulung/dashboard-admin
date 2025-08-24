<template>
  <a-layout-header
    style="
      background: #fff;
      padding: 0;
      display: flex;
      justify-content: space-between;
      align-items: center;
    "
  >
    <span>Admin Panel</span>
    <div class="user-account">
      <a-dropdown>
        <a-avatar
          style="background-color: #87d068"
          icon="user" />
        <template #overlay>
          <a-menu>
            <a-menu-item key="profile">Profile</a-menu-item>
            <a-menu-item key="logout">Logout</a-menu-item>
          </a-menu>
        </template>
      </a-dropdown>
    </div>
  </a-layout-header>
</template>

<script setup lang="ts">
// No script needed for basic topbar
</script>

<style scoped>
.user-account {
  margin-right: 24px;
}
</style>
