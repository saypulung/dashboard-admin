const children = [];
const modules = import.meta.glob("./profiles/*.js", { eager: true });
for (const path in modules) {
  if (modules[path].default) {
    children.push(modules[path].default);
  }
}
export default {
  path: "profiles",
  name: "Profiles",
  children,
};
