import { Box, Button, Card, CardContent, Chip, Stack, Step, StepLabel, Stepper, TextField, Typography } from '@mui/material';
import MobileLayout from '../layouts/MobileLayout';
import { useState } from 'react';

export default function Dispute() {
	const [step, setStep] = useState(0);
	const [merchant, setMerchant] = useState('');
	const [issue, setIssue] = useState('');
	return (
		<MobileLayout>
			<Stack spacing={2}>
				<Stepper activeStep={step} alternativeLabel>
					{['Merchant', 'Issue', 'Actions', 'Proof', 'Success'].map((label) => (
						<Step key={label}><StepLabel>{label}</StepLabel></Step>
					))}
				</Stepper>
				{step === 0 && (
					<Card>
						<CardContent>
							<Typography variant="h2">Select Merchant</Typography>
							<Stack direction="row" spacing={1} sx={{ mt: 1, flexWrap: 'wrap' }}>
								{['Swiggy', 'Zomato', 'Uber', 'Google Play'].map((m) => (
									<Chip key={m} label={m} onClick={() => setMerchant(m)} color={merchant === m ? 'primary' : 'default'} />
								))}
							</Stack>
							<TextField fullWidth size="small" label="Search" sx={{ mt: 1 }} />
							<Button sx={{ mt: 2 }} variant="contained" onClick={() => setStep(1)} disabled={!merchant}>Next</Button>
						</CardContent>
					</Card>
				)}
				{step === 1 && (
					<Card>
						<CardContent>
							<Typography variant="h2">Issue Type</Typography>
							<Stack spacing={1} sx={{ mt: 1 }}>
								{['Charged after cancellation', 'Duplicate charge', 'Free trial auto-renewal', 'Unknown charge'].map((i) => (
									<Chip key={i} label={i} onClick={() => setIssue(i)} color={issue === i ? 'primary' : 'default'} />
								))}
							</Stack>
							<Button sx={{ mt: 2 }} variant="contained" onClick={() => setStep(2)} disabled={!issue}>Next</Button>
						</CardContent>
					</Card>
				)}
				{step === 2 && (
					<Card>
						<CardContent>
							<Typography variant="h2">Guided Actions</Typography>
							<Stack spacing={1} sx={{ mt: 1 }}>
								<Typography>Call customer care: 1800-XXX-XXX</Typography>
								<Button variant="outlined">Copy Email Template</Button>
								<Button variant="outlined">Open App</Button>
							</Stack>
							<Button sx={{ mt: 2 }} variant="contained" onClick={() => setStep(3)}>Next</Button>
						</CardContent>
					</Card>
				)}
				{step === 3 && (
					<Card>
						<CardContent>
							<Typography variant="h2">Save Proof</Typography>
							<TextField fullWidth label="Add notes" multiline rows={3} sx={{ mt: 1 }} />
							<Button sx={{ mt: 1 }} variant="outlined">Upload screenshot</Button>
							<Button sx={{ mt: 2 }} variant="contained" onClick={() => setStep(4)}>Save dispute case</Button>
						</CardContent>
					</Card>
				)}
				{step === 4 && (
					<Box textAlign="center">
						<Typography variant="h2">Dispute case #12345 created</Typography>
						<Typography>We'll remind you in 3 days to check status</Typography>
						<Button sx={{ mt: 2 }} variant="contained" href="/today">Back to Home</Button>
					</Box>
				)}
			</Stack>
		</MobileLayout>
	);
}