import { lazy } from 'react';

// Lazy load components for better performance
export const LazyAdmin = lazy(() => import('../components/Admin/Admin'));
export const LazyResume = lazy(() => import('../components/Resume/Resume'));
export const LazyAdminDashboard = lazy(() => import('../components/Admin/AdminDashboard'));

// Preload components when hovering over links
export const preloadComponent = (componentName) => {
  switch (componentName) {
    case 'admin':
      return import('../components/Admin/Admin');
    case 'resume':
      return import('../components/Resume/Resume');
    case 'dashboard':
      return import('../components/Admin/AdminDashboard');
    default:
      return Promise.resolve();
  }
};

export default {
  LazyAdmin,
  LazyResume,
  LazyAdminDashboard,
  preloadComponent,
};
