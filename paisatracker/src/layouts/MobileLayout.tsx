import { Box, Container } from '@mui/material';
import type { PropsWithChildren } from 'react';
import BottomNav from '../components/BottomNav';

export default function MobileLayout({ children }: PropsWithChildren) {
	return (
		<Box sx={{ bgcolor: 'background.default', minHeight: '100vh', pb: '72px' }}>
			<Container maxWidth="sm" sx={{ px: 2, pt: 2 }}>
				{children}
			</Container>
			<BottomNav />
		</Box>
	);
}