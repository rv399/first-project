import { createTheme } from '@mui/material/styles';

export const categoryColors = {
	food: '#22C55E',
	transport: '#06B6D4',
	gaming: '#8B5CF6',
	emis: '#F59E0B',
	success: '#10B981',
	warning: '#F59E0B',
	error: '#EF4444',
};

const theme = createTheme({
	palette: {
		primary: {
			main: '#2563EB',
		},
		secondary: {
			main: '#64748B',
		},
		success: { main: categoryColors.success },
		warning: { main: categoryColors.warning },
		error: { main: categoryColors.error },
		background: {
			default: '#fafafa',
			paper: '#ffffff',
		},
	},
	typography: {
		fontFamily: 'Inter, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, Noto Sans, \"Apple Color Emoji\", \"Segoe UI Emoji\"',
		h1: { fontWeight: 700, fontSize: '24px' },
		h2: { fontWeight: 700, fontSize: '20px' },
		body1: { fontSize: '16px' },
		body2: { fontSize: '14px' },
		button: { textTransform: 'none', fontWeight: 600, letterSpacing: 0.2 },
	},
	shape: { borderRadius: 8 },
	components: {
		MuiCard: {
			styleOverrides: { root: { borderRadius: 8, boxShadow: '0 1px 6px rgba(0,0,0,0.06)' } },
		},
		MuiChip: {
			styleOverrides: { root: { borderRadius: 16 } },
		},
		MuiButton: {
			styleOverrides: { root: { borderRadius: 8 } },
		},
	},
});

export default theme;