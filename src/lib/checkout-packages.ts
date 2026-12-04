export const checkoutPackages = {
	'starter-plan': {
		title: 'Starter Plan',
		description: 'Software for your website, social media automation, and mobile presence.',
		monthlyTotal: 149,
		trialDays: 0,
		items: [{ key: 'starterPlan', name: 'Starter Plan', price: '$149 / month' }],
	},
	'starter-plan-trial': {
		title: 'Starter Plan',
		description: 'Software for your website, social media automation, and mobile presence.',
		monthlyTotal: 149,
		trialDays: 14,
		items: [{ key: 'starterPlanTrial', name: 'Starter Plan', price: '$149 / month' }],
	},
	'local-mafia-plan': {
		title: 'Local Mafia Plan',
		description: 'Your complete automation platform for customer follow-up, local presence, and performance insights.',
		monthlyTotal: 497,
		trialDays: 0,
		items: [{ key: 'localMafiaPlan', name: 'Local Mafia Plan', price: '$497 / month' }],
	},
	'local-mafia-plan-trial': {
		title: 'Local Mafia Plan',
		description: 'Your complete automation platform for customer follow-up, local presence, and performance insights.',
		monthlyTotal: 497,
		trialDays: 14,
		items: [{ key: 'localMafiaPlanTrial', name: 'Local Mafia Plan', price: '$497 / month' }],
	},
} as const;

export type CheckoutPackageSlug = keyof typeof checkoutPackages;
