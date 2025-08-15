import { Box, Card, CardContent, Stack, Switch, Typography, Button } from '@mui/material';
import MobileLayout from '../layouts/MobileLayout';
import { useParams } from 'react-router-dom';
import { useAppStore } from '../store';

export default function EmiDetail() {
	const { id } = useParams();
	const emi = useAppStore((s) => s.emis.find((e) => e.id === id));
	if (!emi) return null;
	return (
		<MobileLayout>
			<Stack spacing={2}>
				<Card>
					<CardContent>
						<Typography variant="h2">{emi.title}</Typography>
						<Typography>₹{emi.amountMonthly}/mo • {emi.monthsLeft} months left • Due {emi.dueDay}th</Typography>
					</CardContent>
				</Card>
				<Card>
					<CardContent>
						<Stack direction="row" alignItems="center" spacing={1}>
							<Switch defaultChecked />
							<Typography>Notify 3 days before due date</Typography>
						</Stack>
					</CardContent>
				</Card>
				<Card>
					<CardContent>
						<Typography>Payment history (mock)</Typography>
						<Box sx={{ height: 120, bgcolor: 'grey.100', borderRadius: 1, mt: 1 }} />
					</CardContent>
				</Card>
				<Button variant="contained">Calculate early closure</Button>
			</Stack>
		</MobileLayout>
	);
}