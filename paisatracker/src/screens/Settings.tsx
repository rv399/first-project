import { Button, Card, CardContent, FormControlLabel, Stack, Switch, TextField, Typography } from '@mui/material';
import MobileLayout from '../layouts/MobileLayout';
import { useAppStore } from '../store';

export default function Settings() {
	const settings = useAppStore((s) => s.settings);
	const setSettings = useAppStore((s) => s.setSettings);
	return (
		<MobileLayout>
			<Stack spacing={2}>
				<Card>
					<CardContent>
						<Typography variant="h2">Data Controls</Typography>
						<Stack direction="row" spacing={1} sx={{ mt: 1 }}>
							<Button variant="outlined" onClick={() => alert('CSV exported (demo)')}>Export data (CSV)</Button>
							<Button variant="outlined" color="error" onClick={() => confirm('Delete all data?') && alert('Deleted (demo)')}>Delete all data</Button>
						</Stack>
						<FormControlLabel sx={{ mt: 1 }} control={<Switch checked={!settings.connectionsEnabled} onChange={(e) => setSettings({ connectionsEnabled: !e.target.checked })} />} label="Disable connections" />
					</CardContent>
				</Card>
				<Card>
					<CardContent>
						<Typography variant="h2">Notifications</Typography>
						<Stack>
							{(['food','transport','gaming','emis'] as const).map((k) => (
								<FormControlLabel
									key={k}
									control={<Switch checked={settings.notifications[k]} onChange={(e) => setSettings({ notifications: { ...settings.notifications, [k]: e.target.checked } })} />}
									label={`${k[0].toUpperCase()}${k.slice(1)} notifications`}
								/>
							))}
						</Stack>
						<Typography sx={{ mt: 1 }}>Quiet hours</Typography>
						<Stack direction="row" spacing={1}>
							<TextField size="small" label="Start" defaultValue={settings.quietHours.start} />
							<TextField size="small" label="End" defaultValue={settings.quietHours.end} />
						</Stack>
					</CardContent>
				</Card>
				<Card>
					<CardContent>
						<Typography variant="h2">Privacy</Typography>
						<Typography variant="body2">How we protect your data</Typography>
						<Button sx={{ mt: 1 }} variant="outlined">Terms of service</Button>
					</CardContent>
				</Card>
			</Stack>
		</MobileLayout>
	);
}