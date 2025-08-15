import { Card, CardContent, Chip, FormControlLabel, Stack, Switch, Typography, Button } from '@mui/material';
import MobileLayout from '../layouts/MobileLayout';
import { useAppStore } from '../store';

export default function Upcoming() {
	const items = useAppStore((s) => s.upcoming);
	const showHighOnly = useAppStore((s) => s.ui.showHighConfidenceOnly);
	const toggle = useAppStore((s) => s.toggleHighConfidence);
	const filtered = showHighOnly ? items.filter((i) => i.confidence === 'High') : items;
	const groups: Record<string, typeof filtered> = filtered.reduce((acc, i) => {
		acc[i.weekGroup] = acc[i.weekGroup] || [];
		acc[i.weekGroup].push(i);
		return acc;
	}, {} as any);
	const order = ['This Week','Next Week','Week 3-4'];
	return (
		<MobileLayout>
			<Stack spacing={2}>
				<FormControlLabel control={<Switch checked={showHighOnly} onChange={toggle} />} label="Show high-confidence only" />
				{order.filter((g) => groups[g])
					.map((g) => [g, groups[g]] as const)
					.map(([group, list]) => (
						<Card key={group}>
							<CardContent>
								<Typography variant="h2">{group}</Typography>
								<Stack spacing={1} sx={{ mt: 1 }}>
									{list.map((i) => (
										<Stack key={i.id} direction="row" justifyContent="space-between" alignItems="center">
											<Typography>{i.title}</Typography>
											<Stack direction="row" spacing={1} alignItems="center">
												<Typography fontWeight={700}>₹{i.amount}</Typography>
												<Chip size="small" label={`${i.confidence} confidence`} />
											</Stack>
										</Stack>
									))}
								</Stack>
							</CardContent>
						</Card>
					))}
				<Card>
					<CardContent>
						<Typography>Reduce forecast by ₹1,200</Typography>
						<Button sx={{ mt: 1 }} variant="outlined" onClick={() => (window.location.href = '/controls')}>Open quick caps</Button>
					</CardContent>
				</Card>
			</Stack>
		</MobileLayout>
	);
}