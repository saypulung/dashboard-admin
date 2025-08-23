// Dynamically import all child routes from the settings folder
const children = [];
const modules = import.meta.glob('./settings/*.js', { eager: true });
for (const path in modules) {
  if (modules[path].default) {
    children.push(modules[path].default);
  }
}

export default [
  {
    path: '/settings',
    name: 'Settings',
    children,
  },
];
