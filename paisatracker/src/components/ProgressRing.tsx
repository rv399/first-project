import { Box, Typography } from '@mui/material';

type Props = { size?: number; value: number; max: number; color?: string; label?: string };

export default function ProgressRing({ size = 120, value, max, color = '#2563EB', label }: Props) {
	const radius = (size - 16) / 2;
	const circumference = 2 * Math.PI * radius;
	const progress = Math.min(1, value / max);
	const dash = circumference * progress;
	return (
		<Box position="relative" width={size} height={size}>
			<svg width={size} height={size}>
				<circle cx={size / 2} cy={size / 2} r={radius} stroke="#eee" strokeWidth={12} fill="none" />
				<circle
					cx={size / 2}
					cy={size / 2}
					r={radius}
					stroke={color}
					strokeWidth={12}
					fill="none"
					strokeDasharray={`${dash} ${circumference}`}
					style={{ transition: 'stroke-dasharray 600ms ease' }}
					transform={`rotate(-90 ${size / 2} ${size / 2})`}
				/>
			</svg>
			<Box position="absolute" top={0} left={0} width={size} height={size} display="flex" alignItems="center" justifyContent="center">
				<Typography variant="body1" fontWeight={700}>{Math.round(progress * 100)}%</Typography>
				{label && <Typography variant="caption" color="text.secondary" sx={{ position: 'absolute', bottom: 8 }}>{label}</Typography>}
			</Box>
		</Box>
	);
}