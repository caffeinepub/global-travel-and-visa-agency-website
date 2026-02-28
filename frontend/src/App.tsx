import { RouterProvider, createRouter, createRoute, createRootRoute } from '@tanstack/react-router';
import { ThemeProvider } from 'next-themes';
import { Toaster } from '@/components/ui/sonner';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import CountriesServicesPage from './pages/CountriesServicesPage';
import ServiceInquiryPage from './pages/ServiceInquiryPage';
import ContactPage from './pages/ContactPage';
import BookingPage from './pages/BookingPage';

const rootRoute = createRootRoute({
  component: Layout,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage,
});

const countriesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/countries',
  component: CountriesServicesPage,
});

const serviceInquiryRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/service-inquiry',
  component: ServiceInquiryPage,
});

const contactRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/contact',
  component: ContactPage,
});

const bookingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/booking',
  component: BookingPage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  countriesRoute,
  serviceInquiryRoute,
  contactRoute,
  bookingRoute,
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <RouterProvider router={router} />
      <Toaster />
    </ThemeProvider>
  );
}
