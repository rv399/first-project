import { ThemeProvider, CssBaseline, StyledEngineProvider } from '@mui/material';
import theme from './theme';
import AppRouter from './router';

function App() {
	return (
		<StyledEngineProvider injectFirst>
			<ThemeProvider theme={theme}>
				<CssBaseline />
				<AppRouter />
			</ThemeProvider>
		</StyledEngineProvider>
	);
}

export default App;
