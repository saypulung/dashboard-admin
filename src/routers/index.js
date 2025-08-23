import dashboardRoutes from "./dashboard";
import settingsRoutes from "./settings";
import login from "./login";

const routes = [...dashboardRoutes, ...settingsRoutes, ...login];

export default routes;
