import { Box, Button, Card, CardContent, Chip, Radio, RadioGroup, FormControlLabel, Stack, Switch, TextField, Typography } from '@mui/material';
import MobileLayout from '../layouts/MobileLayout';
import { useAppStore } from '../store';

export default function Controls() {
	const cat = useAppStore((s) => s.categories.food);
	const setMonthlyCap = useAppStore((s) => s.setMonthlyCap);
	const setWeeklyCap = useAppStore((s) => s.setWeeklyCap);
	return (
		<MobileLayout>
			<Stack spacing={2}>
				<Card>
					<CardContent>
						<Typography variant="h2">Monthly Cap</Typography>
						<Stack direction="row" spacing={1} sx={{ mt: 1 }}>
							{[1000, 2000, 3000, 5000].map((amt) => (
								<Chip key={amt} label={`₹${amt}`} color={cat.capMonthly === amt ? 'primary' : 'default'} onClick={() => setMonthlyCap('food', amt)} />
							))}
						</Stack>
					</CardContent>
				</Card>
				<Card>
					<CardContent>
						<Typography variant="h2">Weekly Cap</Typography>
						<Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 1 }}>
							<Switch checked={cat.capWeeklyEnabled} onChange={(e) => setWeeklyCap('food', e.target.checked, cat.capWeeklyAmount || 1000)} />
							<TextField size="small" label="Weekly Amount" type="number" value={cat.capWeeklyAmount} onChange={(e) => setWeeklyCap('food', true, Number(e.target.value))} />
						</Stack>
					</CardContent>
				</Card>
				<Card>
					<CardContent>
						<Typography variant="h2">Per-Merchant Caps</Typography>
						<Stack spacing={1} sx={{ mt: 1 }}>
							{cat.perMerchantCaps.map((m) => (
								<Stack key={m.merchant} direction="row" spacing={1} alignItems="center">
									<Box flex={1}>{m.merchant}</Box>
									<TextField size="small" type="number" defaultValue={m.amount} />
								</Stack>
							))}
							<Button variant="outlined">Add merchant</Button>
						</Stack>
					</CardContent>
				</Card>
				<Card>
					<CardContent>
						<Typography variant="h2">Cool-off Settings</Typography>
						<RadioGroup row defaultValue="24">
							<FormControlLabel value="6" control={<Radio />} label="6h Short detox" />
							<FormControlLabel value="24" control={<Radio />} label="24h Daily reset" />
							<FormControlLabel value="48" control={<Radio />} label="48h Weekend break" />
						</RadioGroup>
						<Button variant="outlined" onClick={() => alert('Test notification (demo)')}>Test cool-off</Button>
					</CardContent>
				</Card>
				<Card>
					<CardContent>
						<Typography variant="h2">Confirmation</Typography>
						<Typography variant="body2">Monthly cap ₹{cat.capMonthly}, weekly {cat.capWeeklyEnabled ? `₹${cat.capWeeklyAmount}` : 'off'}</Typography>
						<Stack direction="row" spacing={1} sx={{ mt: 1 }}>
							<Button variant="contained" onClick={() => alert('Applied (demo)')}>Apply Changes</Button>
							<Button variant="outlined" color="error">Cancel</Button>
						</Stack>
					</CardContent>
				</Card>
			</Stack>
		</MobileLayout>
	);
}