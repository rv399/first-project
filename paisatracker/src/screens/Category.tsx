import { Box, Button, Card, CardContent, Chip, Stack, Switch, Tab, Tabs, TextField, Typography } from '@mui/material';
import { useParams } from 'react-router-dom';
import MobileLayout from '../layouts/MobileLayout';
import ProgressRing from '../components/ProgressRing';
import { categoryColors } from '../theme';
import { useAppStore } from '../store';
import { useMemo, useState } from 'react';

export default function CategoryScreen() {
	const { key } = useParams();
	const categoryKey = (key as 'food' | 'transport' | 'gaming') ?? 'food';
	const cat = useAppStore((s) => s.categories[categoryKey]);
	const setMonthlyCap = useAppStore((s) => s.setMonthlyCap);
	const setWeeklyCap = useAppStore((s) => s.setWeeklyCap);
	const setPause = useAppStore((s) => s.setPause);
	const incrementRepetition = useAppStore((s) => s.incrementRepetition);
	const resetRepetition = useAppStore((s) => s.resetRepetition);
	const updatePerMerchantCap = useAppStore((s) => s.updatePerMerchantCap);

	const [tab, setTab] = useState(0);
	const [showSurge, setShowSurge] = useState(false);
	const [showSpree, setShowSpree] = useState(false);
	const [showCapEdge, setShowCapEdge] = useState(cat.spendThisMonth / cat.capMonthly >= 0.9);
	const color = useMemo(() => categoryColors[categoryKey], [categoryKey]);

	const handleDemoAction = () => {
		if (categoryKey === 'transport') {
			setShowSurge(true);
			return;
		}
		const count = incrementRepetition(categoryKey);
		if (count >= 3) {
			setShowSpree(true);
			resetRepetition(categoryKey);
		}
	};

	return (
		<MobileLayout>
			<Stack spacing={2}>
				<Card>
					<CardContent>
						<Box sx={{ display: 'grid', gridTemplateColumns: '120px 1fr', gap: 2, alignItems: 'center' }}>
							<ProgressRing value={cat.spendThisMonth} max={cat.capMonthly} color={color} label={`${cat.spendThisMonth} / ${cat.capMonthly}`} />
							<Box>
								<Typography variant="h2" sx={{ mb: 1, textTransform: 'capitalize' }}>{categoryKey}</Typography>
								<Chip label={`₹${cat.forecast30d} predicted next 30 days (High confidence)`} sx={{ mb: 1 }} />
								<Typography variant="body2" color="text.secondary">~₹{cat.avoidableEst} likely avoidable this month</Typography>
							</Box>
						</Box>
					</CardContent>
				</Card>

				<Tabs value={tab} onChange={(_, v) => setTab(v)} variant="fullWidth">
					<Tab label="Insights" />
					<Tab label="Merchants" />
					<Tab label="Controls" />
				</Tabs>

				{tab === 0 && (
					<Stack spacing={2}>
						<Card>
							<CardContent>
								<Typography>Day/Time heatmap (mock)</Typography>
								<Chip label="3 food orders today" sx={{ mt: 1, mr: 1 }} />
								<Chip label="Most orders 7-9 PM weekends" />
							</CardContent>
						</Card>
						{categoryKey === 'food' && (
							<Button variant="contained" onClick={handleDemoAction}>Order Food</Button>
						)}
						{categoryKey === 'transport' && (
							<Button variant="contained" onClick={handleDemoAction}>Book Ride</Button>
						)}
						{categoryKey === 'gaming' && (
							<Button variant="contained" onClick={handleDemoAction}>Buy IAP</Button>
						)}
					</Stack>
				)}

				{tab === 1 && (
					<Stack spacing={2}>
						<Card>
							<CardContent>
								<Stack spacing={1}>
									{useAppStore.getState().transactions
										.filter((t) => t.category === categoryKey)
										.slice(0, 5)
										.map((t) => (
											<Stack key={t.id} direction="row" alignItems="center" spacing={1}>
												<Box flex={1}>{t.merchant}</Box>
												<TextField
													label="Cap"
													type="number"
													size="small"
													defaultValue={cat.perMerchantCaps.find((m) => m.merchant === t.merchant)?.amount ?? 500}
													onBlur={(e) => updatePerMerchantCap(categoryKey, t.merchant, Number(e.target.value))}
												/>
												<Button size="small" color="error" variant="outlined">Block</Button>
											</Stack>
										))}
								</Stack>
							</CardContent>
						</Card>
					</Stack>
				)}

				{tab === 2 && (
					<Stack spacing={2}>
						<Card>
							<CardContent>
								<Typography gutterBottom>Monthly cap</Typography>
								<Stack direction="row" spacing={1}>
									{[1000, 2000, 3000].map((amt) => (
										<Chip
											key={amt}
											label={`₹${amt}`}
											color={cat.capMonthly === amt ? 'primary' : 'default'}
											onClick={() => setMonthlyCap(categoryKey, amt)}
										/>
									))}
								</Stack>
								<Typography sx={{ mt: 2 }} gutterBottom>Weekly cap</Typography>
								<Stack direction="row" spacing={1} alignItems="center">
									<Switch checked={cat.capWeeklyEnabled} onChange={(e) => setWeeklyCap(categoryKey, e.target.checked, cat.capWeeklyAmount || 500)} />
									<TextField label="Amount" type="number" size="small" value={cat.capWeeklyAmount} onChange={(e) => setWeeklyCap(categoryKey, true, Number(e.target.value))} />
								</Stack>
								<Stack direction="row" spacing={1} sx={{ mt: 2 }}>
									<Button variant="contained" onClick={() => alert('Saved (demo)')}>Save changes</Button>
									<Button variant="outlined" color="warning" onClick={() => setPause(categoryKey, 24)}>Daily reset</Button>
									<Button variant="outlined" color="warning" onClick={() => setPause(categoryKey, 48)}>Weekend break</Button>
								</Stack>
							</CardContent>
						</Card>
					</Stack>
				)}
			</Stack>

			{showSurge && (
				<Card sx={{ position: 'fixed', bottom: 90, left: 16, right: 16 }}>
					<CardContent>
						<Typography variant="h2">Price Alert!</Typography>
						<Typography sx={{ my: 1 }}>This ride costs 1.6× your usual ₹200</Typography>
						<Stack direction="row" spacing={1}>
							<Button onClick={() => setShowSurge(false)}>Wait for normal pricing</Button>
							<Button variant="contained" onClick={() => setShowSurge(false)}>Book anyway</Button>
						</Stack>
					</CardContent>
				</Card>
			)}

			{showSpree && (
				<Card sx={{ position: 'fixed', bottom: 90, left: 16, right: 16 }}>
					<CardContent>
						<Typography variant="h2">Spending Streak</Typography>
						<Typography sx={{ my: 1 }}>This is your 3rd order today. Take a breather?</Typography>
						<Stack direction="row" spacing={1}>
							<Button variant="outlined" onClick={() => setPause(categoryKey, 24)}>Pause 24h</Button>
							<Button variant="contained" onClick={() => setShowSpree(false)}>Continue</Button>
						</Stack>
					</CardContent>
				</Card>
			)}

			{showCapEdge && (
				<Card sx={{ position: 'fixed', bottom: 160, left: 16, right: 16 }}>
					<CardContent>
						<Typography variant="h2">Budget Alert</Typography>
						<Typography sx={{ my: 1 }}>You've hit 90% of your ₹{cat.capMonthly} {categoryKey[0].toUpperCase()+categoryKey.slice(1)} cap</Typography>
						<Stack direction="row" spacing={1}>
							<Button onClick={() => { setMonthlyCap(categoryKey, cat.capMonthly + 500); setShowCapEdge(false); }}>Increase cap</Button>
							<Button variant="outlined" onClick={() => setShowCapEdge(false)}>Keep cap</Button>
							<Button variant="contained" color="warning" onClick={() => { setPause(categoryKey, 24); setShowCapEdge(false); }}>Pause category</Button>
						</Stack>
					</CardContent>
				</Card>
			)}
		</MobileLayout>
	);
}