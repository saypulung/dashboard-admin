import dashboardRoutes from './dashboard';
import settingsRoutes from './settings';

const routes = [
  ...dashboardRoutes,
  ...settingsRoutes,
];

export default routes;
