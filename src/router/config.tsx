
import { type RouteObject } from 'react-router-dom';
import HomePage from '../pages/home/page';
import DashboardPage from '../pages/dashboard/page';
import InventoryPage from '../pages/inventory/page';
import MovementsPage from '../pages/movements/page';
import ReportsPage from '../pages/reports/page';
import DatabaseSetupPage from '../pages/database/page';
import NotFound from '../pages/NotFound';

const routes: RouteObject[] = [
  {
    path: '/',
    element: <HomePage />
  },
  {
    path: '/dashboard',
    element: <DashboardPage />
  },
  {
    path: '/inventory',
    element: <InventoryPage />
  },
  {
    path: '/movements',
    element: <MovementsPage />
  },
  {
    path: '/reports',
    element: <ReportsPage />
  },
  {
    path: '/database',
    element: <DatabaseSetupPage />
  },
  {
    path: '*',
    element: <NotFound />
  }
];

export default routes;
