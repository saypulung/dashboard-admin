<template>
  <a-layout style="min-height: 100vh">
    <a-layout-sider collapsible>
      <div class="logo" />
      <a-menu
        theme="dark"
        mode="inline"
        :selected-keys="[route.path]"
        :open-keys="openKeys"
        @click="({ key }) => router.push(key)"
      >
        <template v-for="item in menuItems">
          <template v-if="item.children">
            <a-sub-menu :key="item.key">
              <template #title>
                <span @click.stop="router.push(item.path)">{{
                  item.label
                }}</span>
              </template>
              <a-menu-item
                v-if="item.path"
                :key="item.path">
                {{ item.label }}
              </a-menu-item>
              <a-menu-item
                v-for="child in item.children"
                :key="child.path">
                {{ child.label }}
              </a-menu-item>
            </a-sub-menu>
          </template>
          <a-menu-item
            v-else
            :key="item.path">
            {{ item.label }}
          </a-menu-item>
        </template>
      </a-menu>
    </a-layout-sider>
    <a-layout>
      <TopBar />
      <a-layout-content style="margin: 16px">
        <div style="padding: 24px; background: #fff; min-height: 360px">
          <slot />
        </div>
      </a-layout-content>
    </a-layout>
  </a-layout>
</template>

<script setup>
import TopBar from "../components/TopBar.vue";
import { useRouter, useRoute } from "vue-router";

const router = useRouter();
const route = useRoute();

const generateMenu = (routes, basePath = "") => {
  return routes.map((route) => {
    // Ensure basePath ends with '/' if not empty and route.path does not start with '/'
    let fullPath = basePath;
    if (fullPath && !fullPath.endsWith("/")) fullPath += "/";
    fullPath += route.path.startsWith("/") ? route.path.slice(1) : route.path;
    // Recursively resolve children
    let children = [];
    if (route.children && route.children.length) {
      children = generateMenu(route.children, fullPath);
    }
    return {
      key: fullPath,
      label: route.name,
      path: fullPath,
      children,
    };
  });
};

const menuItems = generateMenu(router.options.routes);

const getOpenKeys = (path) => {
  const segments = path.split("/").filter(Boolean);
  if (segments.length > 1) {
    return ["/" + segments[0]];
  }
  return [];
};

const openKeys = getOpenKeys(route.path);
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
