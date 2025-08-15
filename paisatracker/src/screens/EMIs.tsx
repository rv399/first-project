import { Box, Card, CardContent, Stack, Typography } from '@mui/material';
import MobileLayout from '../layouts/MobileLayout';
import { useAppStore } from '../store';
import dayjs from 'dayjs';
import { useNavigate } from 'react-router-dom';

export default function EMIs() {
	const emis = useAppStore((s) => s.emis);
	const navigate = useNavigate();
	const today = dayjs();
	const daysInMonth = today.daysInMonth();
	return (
		<MobileLayout>
			<Stack spacing={2}>
				<Card>
					<CardContent>
						<Typography variant="h2">EMI Calendar</Typography>
						<Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 1, mt: 1 }}>
							{Array.from({ length: daysInMonth }).map((_, idx) => {
								const day = idx + 1;
								const due = emis.find((e) => e.dueDay === day);
								return (
									<Box key={day} sx={{ p: 1, borderRadius: 1, bgcolor: due ? 'warning.light' : 'background.paper', textAlign: 'center' }}>
										<Typography variant="caption">{day}</Typography>
										{due && <Typography variant="caption" display="block">₹{due.amountMonthly}</Typography>}
									</Box>
								);
							})}
						</Box>
					</CardContent>
				</Card>

				<Card>
					<CardContent>
						<Typography variant="h2">Your EMIs</Typography>
						<Stack spacing={1} sx={{ mt: 1 }}>
							{emis.map((e) => (
								<Card key={e.id} onClick={() => navigate(`/emis/${e.id}`)} sx={{ cursor: 'pointer' }}>
									<CardContent sx={{ display: 'flex', justifyContent: 'space-between' }}>
										<Box>
											<Typography>{e.title}</Typography>
											<Typography variant="caption" color="text.secondary">{e.monthsLeft} months left, Due {e.dueDay}th</Typography>
										</Box>
										<Typography fontWeight={700}>₹{e.amountMonthly}/mo</Typography>
									</CardContent>
								</Card>
							))}
						</Stack>
						<Box sx={{ mt: 2, p: 1, bgcolor: 'warning.light', borderRadius: 1 }}>
							<Typography>Adding ₹2,499/mo EMI pushes you past ₹10k/mo limit</Typography>
						</Box>
					</CardContent>
				</Card>
			</Stack>
		</MobileLayout>
	);
}