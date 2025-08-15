import { Box, Button, Card, CardContent, Chip, Fab, Stack, Typography } from '@mui/material';
import SavingsIcon from '@mui/icons-material/Savings';
import TimelineIcon from '@mui/icons-material/Timeline';
import CreditCardIcon from '@mui/icons-material/CreditCard';
import AddIcon from '@mui/icons-material/Add';
import MobileLayout from '../layouts/MobileLayout';
import { useAppStore } from '../store';
import { useNavigate } from 'react-router-dom';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';

dayjs.extend(relativeTime);

export default function Home() {
	const navigate = useNavigate();
	const transactions = useAppStore((s) => s.transactions).slice(0, 10);
	return (
		<MobileLayout>
			<Stack spacing={2}>
				<Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 2 }}>
					<Card sx={{ borderLeft: '4px solid #10B981' }}>
						<CardContent>
							<Stack direction="row" spacing={1} alignItems="center">
								<SavingsIcon color="success" />
								<Typography variant="body2">₹740 saved this month</Typography>
							</Stack>
						</CardContent>
					</Card>
					<Card sx={{ borderLeft: '4px solid #F59E0B' }}>
						<CardContent>
							<Stack direction="row" spacing={1} alignItems="center">
								<TimelineIcon color="warning" />
								<Typography variant="body2">₹6,200 upcoming 30 days</Typography>
							</Stack>
						</CardContent>
					</Card>
					<Card sx={{ borderLeft: '4px solid #3B82F6' }}>
						<CardContent>
							<Stack direction="row" spacing={1} alignItems="center">
								<CreditCardIcon color="primary" />
								<Typography variant="body2">₹6,298 EMIs this month</Typography>
							</Stack>
						</CardContent>
					</Card>
				</Box>

				<Stack direction="row" spacing={1} flexWrap="wrap">
					<Chip label="Hit 90% Food cap" color="error" onClick={() => navigate('/category/food')} />
					<Chip label="3rd ride today?" color="warning" onClick={() => navigate('/category/transport')} />
					<Chip label="Gaming spree detected" color="secondary" onClick={() => navigate('/category/gaming')} />
				</Stack>

				<Box>
					<Typography variant="h2" sx={{ mb: 1 }}>Recent Transactions</Typography>
					<Stack spacing={1}>
						{transactions.map((t) => (
							<Card key={t.id}>
								<CardContent sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
									<Box>
										<Typography>{t.merchant}</Typography>
										<Chip label={t.category} size="small" sx={{ mt: 0.5 }} />
									</Box>
									<Box textAlign="right">
										<Typography fontWeight={700}>₹{t.amount}</Typography>
										<Typography variant="caption" color="text.secondary">{dayjs(t.time).fromNow()}</Typography>
									</Box>
								</CardContent>
							</Card>
						))}
					</Stack>
				</Box>

				<Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 2 }}>
					<Button fullWidth variant="outlined" onClick={() => navigate('/controls')}>Set Cap</Button>
					<Button fullWidth variant="outlined" onClick={() => alert('Paused for 24h (demo)')}>Pause 24h</Button>
					<Button fullWidth variant="outlined" onClick={() => navigate('/dispute')}>Cancel/Dispute</Button>
					<Button fullWidth variant="outlined" onClick={() => navigate('/emis')}>EMI Calendar</Button>
				</Box>
			</Stack>
			<Fab color="primary" aria-label="add" sx={{ position: 'fixed', bottom: 80, right: 16 }} onClick={() => alert('Add savings goal (demo)')}>
				<AddIcon />
			</Fab>
		</MobileLayout>
	);
}