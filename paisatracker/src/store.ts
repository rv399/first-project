import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import dayjs from 'dayjs';

type CategoryKey = 'food' | 'transport' | 'gaming' | 'emis';

type MerchantCap = { merchant: string; amount: number };

type CategoryState = {
	capMonthly: number;
	capWeeklyEnabled: boolean;
	capWeeklyAmount: number;
	coolOffHours: 0 | 6 | 24 | 48;
	perMerchantCaps: MerchantCap[];
	pausedUntil?: string;
	spendThisMonth: number;
	forecast30d: number;
	avoidableEst: number;
};

type Transaction = {
	id: string;
	merchant: string;
	amount: number;
	category: Exclude<CategoryKey, 'emis'>;
	time: string;
	logo?: string;
};

type EmiItem = {
	id: string;
	title: string;
	amountMonthly: number;
	monthsLeft: number;
	dueDay: number;
	startDate: string;
	notifyDaysBefore: number;
	paymentHistory: { date: string; amount: number }[];
};

type UpcomingItem = {
	id: string;
	title: string;
	amount: number;
	confidence: 'High' | 'Medium' | 'Low';
	weekGroup: 'This Week' | 'Next Week' | 'Week 3-4';
};

type Settings = {
	notifications: {
		food: boolean;
		transport: boolean;
		gaming: boolean;
		emis: boolean;
	};
	quietHours: { start: string; end: string };
	connectionsEnabled: boolean;
};

type AppState = {
	categories: Record<CategoryKey, CategoryState>;
	transactions: Transaction[];
	emis: EmiItem[];
	upcoming: UpcomingItem[];
	settings: Settings;
	ui: {
		showHighConfidenceOnly: boolean;
		repetitionCounters: Record<'food' | 'gaming' | 'transport', number>;
	};

	setMonthlyCap: (category: Exclude<CategoryKey, 'emis'>, amount: number) => void;
	setWeeklyCap: (category: Exclude<CategoryKey, 'emis'>, enabled: boolean, amount?: number) => void;
	setCoolOff: (category: Exclude<CategoryKey, 'emis'>, hours: 0 | 6 | 24 | 48) => void;
	setPause: (category: Exclude<CategoryKey, 'emis'>, hours: number) => void;
	addPerMerchantCap: (category: Exclude<CategoryKey, 'emis'>, merchant: string, amount: number) => void;
	updatePerMerchantCap: (category: Exclude<CategoryKey, 'emis'>, merchant: string, amount: number) => void;
	incrementRepetition: (category: 'food' | 'gaming' | 'transport') => number;
	resetRepetition: (category: 'food' | 'gaming' | 'transport') => void;
	setSettings: (settings: Partial<Settings>) => void;
	toggleHighConfidence: () => void;
};

const now = dayjs();

const initialState: Omit<AppState, keyof AppState> | any = {
	categories: {
		food: {
			capMonthly: 2000,
			capWeeklyEnabled: false,
			capWeeklyAmount: 0,
			coolOffHours: 0,
			perMerchantCaps: [
				{ merchant: 'Swiggy', amount: 500 },
				{ merchant: 'Zomato', amount: 500 },
			],
			spendThisMonth: 1800,
			forecast30d: 1600,
			avoidableEst: 400,
		},
		transport: {
			capMonthly: 2500,
			capWeeklyEnabled: false,
			capWeeklyAmount: 0,
			coolOffHours: 0,
			perMerchantCaps: [
				{ merchant: 'Uber', amount: 400 },
				{ merchant: 'Ola', amount: 400 },
			],
			spendThisMonth: 1200,
			forecast30d: 1000,
			avoidableEst: 200,
		},
		gaming: {
			capMonthly: 1500,
			capWeeklyEnabled: false,
			capWeeklyAmount: 0,
			coolOffHours: 0,
			perMerchantCaps: [
				{ merchant: 'Google Play', amount: 399 },
			],
			spendThisMonth: 900,
			forecast30d: 800,
			avoidableEst: 300,
		},
		emis: {
			capMonthly: 6298,
			capWeeklyEnabled: false,
			capWeeklyAmount: 0,
			coolOffHours: 0,
			perMerchantCaps: [],
			spendThisMonth: 6298,
			forecast30d: 6298,
			avoidableEst: 0,
		},
	},
	transactions: [
		{ id: 't1', merchant: 'Swiggy', amount: 320, category: 'food', time: now.subtract(2, 'hour').toISOString() },
		{ id: 't2', merchant: 'Uber', amount: 240, category: 'transport', time: now.subtract(3, 'hour').toISOString() },
		{ id: 't3', merchant: "McDonald's", amount: 280, category: 'food', time: now.subtract(5, 'hour').toISOString() },
		{ id: 't4', merchant: 'Google Play', amount: 159, category: 'gaming', time: now.subtract(8, 'hour').toISOString() },
		{ id: 't5', merchant: 'Zomato', amount: 290, category: 'food', time: now.subtract(1, 'day').toISOString() },
		{ id: 't6', merchant: 'Ola', amount: 180, category: 'transport', time: now.subtract(1, 'day').toISOString() },
		{ id: 't7', merchant: 'Steam', amount: 399, category: 'gaming', time: now.subtract(2, 'day').toISOString() },
		{ id: 't8', merchant: "Domino's", amount: 350, category: 'food', time: now.subtract(2, 'day').toISOString() },
		{ id: 't9', merchant: 'Rapido', amount: 160, category: 'transport', time: now.subtract(3, 'day').toISOString() },
		{ id: 't10', merchant: 'App Store', amount: 79, category: 'gaming', time: now.subtract(3, 'day').toISOString() },
	],
	emis: [
		{
			id: 'e1',
			title: 'iPhone',
			amountMonthly: 4999,
			monthsLeft: 9,
			dueDay: 28,
			startDate: now.subtract(3, 'month').toISOString(),
			notifyDaysBefore: 3,
			paymentHistory: Array.from({ length: 3 }).map((_, i) => ({
				date: now.subtract(3 - i, 'month').toISOString(),
				amount: 4999,
			})),
		},
		{
			id: 'e2',
			title: 'Smartwatch',
			amountMonthly: 1299,
			monthsLeft: 5,
			dueDay: 5,
			startDate: now.subtract(7, 'month').toISOString(),
			notifyDaysBefore: 3,
			paymentHistory: Array.from({ length: 7 }).map((_, i) => ({
				date: now.subtract(7 - i, 'month').toISOString(),
				amount: 1299,
			})),
		},
	],
	upcoming: [
		{ id: 'u1', title: 'Zomato', amount: 320, confidence: 'High', weekGroup: 'This Week' },
		{ id: 'u2', title: 'Uber', amount: 240, confidence: 'Medium', weekGroup: 'This Week' },
		{ id: 'u3', title: 'Play Store', amount: 159, confidence: 'High', weekGroup: 'Next Week' },
		{ id: 'u4', title: 'Swiggy', amount: 280, confidence: 'Low', weekGroup: 'Next Week' },
		{ id: 'u5', title: 'EMI HDFC', amount: 4999, confidence: 'High', weekGroup: 'Week 3-4' },
	],
	settings: {
		notifications: { food: true, transport: true, gaming: true, emis: true },
		quietHours: { start: '22:00', end: '07:00' },
		connectionsEnabled: true,
	},
	ui: {
		showHighConfidenceOnly: false,
		repetitionCounters: { food: 0, transport: 0, gaming: 0 },
	},
};

export const useAppStore = create<AppState>()(persist((set, get) => ({
	...initialState,
	setMonthlyCap: (category, amount) =>
		set((state) => ({
			categories: {
				...state.categories,
				[category]: { ...state.categories[category], capMonthly: amount },
			},
		})),
	setWeeklyCap: (category, enabled, amount = 0) =>
		set((state) => ({
			categories: {
				...state.categories,
				[category]: {
					...state.categories[category],
					capWeeklyEnabled: enabled,
					capWeeklyAmount: amount,
				},
			},
		})),
	setCoolOff: (category, hours) =>
		set((state) => ({
			categories: {
				...state.categories,
				[category]: { ...state.categories[category], coolOffHours: hours },
			},
		})),
	setPause: (category, hours) =>
		set((state) => ({
			categories: {
				...state.categories,
				[category]: { ...state.categories[category], pausedUntil: dayjs().add(hours, 'hour').toISOString() },
			},
		})),
	addPerMerchantCap: (category, merchant, amount) =>
		set((state) => ({
			categories: {
				...state.categories,
				[category]: {
					...state.categories[category],
					perMerchantCaps: [...state.categories[category].perMerchantCaps, { merchant, amount }],
				},
			},
		})),
	updatePerMerchantCap: (category, merchant, amount) =>
		set((state) => ({
			categories: {
				...state.categories,
				[category]: {
					...state.categories[category],
					perMerchantCaps: state.categories[category].perMerchantCaps.map((m) =>
						m.merchant === merchant ? { ...m, amount } : m
					),
				},
			},
		})),
	incrementRepetition: (category) => {
		const current = get().ui.repetitionCounters[category] ?? 0;
		const next = current + 1;
		set((state) => ({ ui: { ...state.ui, repetitionCounters: { ...state.ui.repetitionCounters, [category]: next } } }));
		return next;
	},
	resetRepetition: (category) => set((state) => ({ ui: { ...state.ui, repetitionCounters: { ...state.ui.repetitionCounters, [category]: 0 } } })),
	setSettings: (settings) => set((state) => ({ settings: { ...state.settings, ...settings, notifications: { ...state.settings.notifications, ...settings.notifications } } })),
	toggleHighConfidence: () => set((state) => ({ ui: { ...state.ui, showHighConfidenceOnly: !state.ui.showHighConfidenceOnly } })),
}), {
	name: 'paisatracker-store',
	storage: createJSONStorage(() => localStorage),
	partialize: (state) => ({
		categories: state.categories,
		settings: state.settings,
		ui: state.ui,
		upcoming: state.upcoming,
		emis: state.emis,
		transactions: state.transactions,
	}),
}));