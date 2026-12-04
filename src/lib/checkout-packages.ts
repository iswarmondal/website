export const checkoutPackages = {
	'starter-plan': {
		title: 'Starter Plan',
		description: 'A solid foundation for showing up online and staying connected with customers.',
		monthlyTotal: 149,
		items: [{ key: 'starterPlan', name: 'Starter Plan', price: '$149 / month' }],
	},
	'local-mafia-plan': {
		title: 'Local Mafia Plan',
		description: 'Your complete local growth system, from website and social media to follow-up and SEO.',
		monthlyTotal: 497,
		items: [{ key: 'localMafiaPlan', name: 'Local Mafia Plan', price: '$497 / month' }],
	},
} as const;

export type CheckoutPackageSlug = keyof typeof checkoutPackages;
