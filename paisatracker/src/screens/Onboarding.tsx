import { Box, Button, Card, CardContent, Chip, Stack, Typography } from '@mui/material';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import DirectionsCarIcon from '@mui/icons-material/DirectionsCar';
import SportsEsportsIcon from '@mui/icons-material/SportsEsports';
import SmartphoneIcon from '@mui/icons-material/Smartphone';
import MobileLayout from '../layouts/MobileLayout';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function Onboarding() {
	const navigate = useNavigate();
	const [step, setStep] = useState<number>(1);
	return (
		<MobileLayout>
			{step === 1 && (
				<Box>
					<Typography variant="h1" gutterBottom>See. Predict. Control.</Typography>
					<Stack direction="row" spacing={1} sx={{ my: 2, flexWrap: 'wrap' }}>
						<Chip icon={<RestaurantIcon />} label="Food & Dining" color="success" variant="outlined" />
						<Chip icon={<DirectionsCarIcon />} label="Transport" color="primary" variant="outlined" />
						<Chip icon={<SportsEsportsIcon />} label="Gaming" color="secondary" variant="outlined" />
						<Chip icon={<SmartphoneIcon />} label="Gadget EMIs" color="warning" variant="outlined" />
					</Stack>
					<Button fullWidth variant="contained" size="large" onClick={() => setStep(2)}>Get Started</Button>
				</Box>
			)}
			{step === 2 && (
				<Card>
					<CardContent>
						<Typography variant="h2" gutterBottom>Permissions Setup</Typography>
						<Stack spacing={1} sx={{ mb: 2 }}>
							<Chip label="Import bank statements (PDF)" />
							<Chip label="Scan SMS/Email for charges" />
							<Chip label="Send smart notifications" />
						</Stack>
						<Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>Data stays local, delete anytime.</Typography>
						<Stack direction="row" spacing={2}>
							<Button variant="contained" fullWidth onClick={() => setStep(3)}>Allow All</Button>
							<Button variant="outlined" fullWidth onClick={() => setStep(3)}>Skip</Button>
						</Stack>
					</CardContent>
				</Card>
			)}
			{step === 3 && (
				<Box textAlign="center">
					<Typography variant="h2" gutterBottom>You're all set!</Typography>
					<Button variant="contained" size="large" onClick={() => { localStorage.setItem('onboarded','1'); navigate('/today'); }}>Start Tracking</Button>
				</Box>
			)}
		</MobileLayout>
	);
}