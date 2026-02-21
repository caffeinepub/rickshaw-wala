import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { createRouter, createRoute, createRootRoute, RouterProvider, Outlet } from '@tanstack/react-router';
import { useInternetIdentity } from './hooks/useInternetIdentity';
import { useGetCallerUserProfile } from './hooks/useQueries';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import RestaurantListPage from './pages/RestaurantListPage';
import RestaurantMenuPage from './pages/RestaurantMenuPage';
import AddRestaurantPage from './pages/AddRestaurantPage';
import AddMenuItemPage from './pages/AddMenuItemPage';
import RegistrationModal from './components/RegistrationModal';
import { useEffect, useState } from 'react';
import { Toaster } from '@/components/ui/sonner';
import { ThemeProvider } from 'next-themes';

const rootRoute = createRootRoute({
  component: () => (
    <Layout>
      <Outlet />
    </Layout>
  ),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage,
});

const restaurantsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/restaurants',
  component: RestaurantListPage,
});

const restaurantMenuRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/restaurants/$id',
  component: RestaurantMenuPage,
});

const addRestaurantRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin/add-restaurant',
  component: AddRestaurantPage,
});

const addMenuItemRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin/add-menu-item',
  component: AddMenuItemPage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  restaurantsRoute,
  restaurantMenuRoute,
  addRestaurantRoute,
  addMenuItemRoute,
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

function AppContent() {
  const { identity } = useInternetIdentity();
  const { data: userProfile, isLoading: profileLoading, isFetched } = useGetCallerUserProfile();
  const [showRegistrationModal, setShowRegistrationModal] = useState(false);

  const isAuthenticated = !!identity;
  const showProfileSetup = isAuthenticated && !profileLoading && isFetched && userProfile === null;

  useEffect(() => {
    if (showProfileSetup) {
      setShowRegistrationModal(true);
    } else {
      setShowRegistrationModal(false);
    }
  }, [showProfileSetup]);

  return (
    <>
      <RouterProvider router={router} />
      <RegistrationModal 
        isOpen={showRegistrationModal} 
        onClose={() => setShowRegistrationModal(false)} 
      />
      <Toaster />
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <AppContent />
    </ThemeProvider>
  );
}
