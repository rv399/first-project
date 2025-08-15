import { BottomNavigation, BottomNavigationAction, Paper } from '@mui/material';
import TodayIcon from '@mui/icons-material/EventAvailable';
import CategoryIcon from '@mui/icons-material/Category';
import UpdateIcon from '@mui/icons-material/Update';
import CreditCardIcon from '@mui/icons-material/CreditCard';
import SettingsIcon from '@mui/icons-material/Settings';
import { useLocation, useNavigate } from 'react-router-dom';
import { useEffect, useState, type ReactNode } from 'react';

const TABS: { label: string; icon: ReactNode; path: string }[] = [
	{ label: 'Today', icon: <TodayIcon />, path: '/today' },
	{ label: 'Categories', icon: <CategoryIcon />, path: '/category/food' },
	{ label: 'Upcoming', icon: <UpdateIcon />, path: '/upcoming' },
	{ label: 'EMIs', icon: <CreditCardIcon />, path: '/emis' },
	{ label: 'Settings', icon: <SettingsIcon />, path: '/settings' },
];

export default function BottomNav() {
	const location = useLocation();
	const navigate = useNavigate();
	const [value, setValue] = useState(0);

	useEffect(() => {
		const idx = TABS.findIndex((t) => location.pathname.startsWith(t.path));
		setValue(idx === -1 ? 0 : idx);
	}, [location.pathname]);

	return (
		<Paper sx={{ position: 'fixed', bottom: 0, left: 0, right: 0 }} elevation={3}>
			<BottomNavigation
				showLabels
				value={value}
				onChange={(_, newValue) => {
					setValue(newValue);
					navigate(TABS[newValue].path);
				}}
			>
				{TABS.map((t) => (
					<BottomNavigationAction key={t.path} label={t.label} icon={t.icon} />
				))}
			</BottomNavigation>
		</Paper>
	);
}