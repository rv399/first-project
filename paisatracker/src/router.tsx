import { lazy, Suspense } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

const Onboarding = lazy(() => import('./screens/Onboarding'));
const Home = lazy(() => import('./screens/Home'));
const Category = lazy(() => import('./screens/Category'));
const EMIs = lazy(() => import('./screens/EMIs'));
const Upcoming = lazy(() => import('./screens/Upcoming'));
const Settings = lazy(() => import('./screens/Settings'));
const Controls = lazy(() => import('./screens/Controls'));
const Dispute = lazy(() => import('./screens/Dispute'));
const EmiDetail = lazy(() => import('./screens/EmiDetail'));

const Root = () => {
	const onboarded = typeof window !== 'undefined' && localStorage.getItem('onboarded') === '1';
	return <Suspense fallback={null}>{onboarded ? <Home /> : <Onboarding />}</Suspense>;
};

const router = createBrowserRouter([
	{ path: '/', element: <Root /> },
	{ path: '/today', element: <Suspense fallback={null}><Home /></Suspense> },
	{ path: '/category/:key', element: <Suspense fallback={null}><Category /></Suspense> },
	{ path: '/upcoming', element: <Suspense fallback={null}><Upcoming /></Suspense> },
	{ path: '/emis', element: <Suspense fallback={null}><EMIs /></Suspense> },
	{ path: '/emis/:id', element: <Suspense fallback={null}><EmiDetail /></Suspense> },
	{ path: '/settings', element: <Suspense fallback={null}><Settings /></Suspense> },
	{ path: '/controls', element: <Suspense fallback={null}><Controls /></Suspense> },
	{ path: '/dispute', element: <Suspense fallback={null}><Dispute /></Suspense> },
]);

export default function AppRouter() {
	return <RouterProvider router={router} />;
}