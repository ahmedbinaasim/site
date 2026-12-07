// The course plan and where I am in it. This is the file to edit on Fridays.
// A module gets `done: true` only when its whole Definition of Done is true.

export const NOW = {
	module: 1,
	subtopic: 2,
	bandit: 'I have finished OverTheWire Bandit.',
};

export interface Module {
	title: string;
	doneWhen: string[];
	done?: boolean;
	/** Positions in `doneWhen` (from 0) that are already true. */
	met?: number[];
	subtopics?: string[];
}

export const MODULES: Record<number, Module> = {
	1: {
		title: 'Computer systems, Linux and my lab',
		subtopics: [
			'Binary, hex, encodings',
			'CPU, memory, storage, how a program runs',
			'Processes, threads, syscalls, scheduling',
			'Filesystems and permissions',
			'Linux CLI, users, groups, sudo, capabilities',
			'systemd, services, logs, SSH',
			'Virtual machines, namespaces, cgroups',
			'Hardening and backups',
		],
		doneWhen: [
			'Bandit completed with my own notes',
			'A fresh server hardened from memory, each change justified',
			'Lab rebuilds from my script',
		],
		met: [0],
	},
	2: {
		title: 'Programming for security',
		doneWhen: [
			'Port scanner and log parser written from a blank file',
			'A C memory bug written, observed in a debugger and fixed',
			'Tests run on every push',
		],
	},
	3: {
		title: 'Networking',
		doneWhen: [
			'Subnetting done accurately by hand',
			'A captured HTTPS page load explained closed book',
			'Five faults I planted, each diagnosed and logged',
			'CCNA passed, or a timed mock passed if I defer the fee',
		],
	},
	4: {
		title: 'Databases, SQL and query languages',
		doneWhen: [
			'Tenant isolation proven by tests that try to break it',
			'Injection exploited by hand and closed',
			'A query that detects brute force in sample logs',
		],
	},
	5: {
		title: 'Web, HTTP and APIs',
		doneWhen: [
			'OAuth code flow with PKCE drawn closed book',
			'CORS and cookie flags configured and explained',
			'Traffic intercepted and modified in Burp',
		],
	},
	6: {
		title: 'Cryptography and PKI',
		doneWhen: [
			'Cryptopals sets 1 to 3 solved',
			'Forward secrecy explained closed book',
			'Post-quantum migration plan for one of my apps',
		],
	},
	7: {
		title: 'Security principles and threat modelling',
		doneWhen: [
			'Threat model with data flows, ranked threats and mitigations',
			'Someone else has challenged it and I revised it',
			'Security+ passed, or a timed mock passed',
		],
	},
	8: {
		title: 'Windows, Active Directory and identity',
		doneWhen: [
			'Domain built from my notes',
			'One attack path found, exploited, closed and detected',
			'Access review completed with evidence and exceptions',
		],
	},
	9: {
		title: 'Network security',
		doneWhen: [
			'Default deny between segments, verified by scanning',
			'Three attacks run and seen in sensor logs',
			'Rule review signed off in my register',
		],
	},
	10: {
		title: 'Application security',
		doneWhen: [
			'All Apprentice and most Practitioner labs solved',
			'ASVS Level 2 gap report with fixed findings',
			'Exam passed, or its practice exam passed under time',
		],
	},
	11: {
		title: 'Offensive security',
		doneWhen: [
			'Ten retired machines solved without walkthroughs',
			'Report with executive summary, evidence, risk and retest',
		],
	},
	12: {
		title: 'Detection, response, forensics and intelligence',
		doneWhen: [
			'Twenty tested Sigma rules mapped to ATT&CK',
			'My Module 11 attack reconstructed from logs',
			'Tabletop run with another person, actions recorded',
		],
	},
	13: {
		title: 'DevSecOps and software supply chain',
		doneWhen: [
			'A planted secret and a vulnerable dependency both block release',
			'Artifact signature verified at deploy',
			'Pipeline threat model written',
		],
	},
	14: {
		title: 'Cloud and container security',
		doneWhen: [
			'flaws.cloud completed and explained',
			'Guardrails stop three misconfigurations I attempt',
			'Cluster hardened and the attack replayed unsuccessfully',
		],
	},
	15: {
		title: 'Risk, compliance, privacy and audit',
		doneWhen: [
			'Every finding traces to a requirement and evidence',
			'A second person can retest my sample and agree',
			'One-page board memo prices the top risk',
		],
	},
	16: {
		title: 'Machine learning and LLM foundations',
		doneWhen: [
			'Backpropagation implemented by hand',
			'Agent loop with two tools, traced and evaluated',
		],
	},
	17: {
		title: 'Adversarial machine learning',
		doneWhen: [
			'PGD written myself and checked against a library',
			'One defence broken with an attack adapted to it',
			'Replication published with code and seeds',
		],
	},
	18: {
		title: 'LLM application security',
		doneWhen: [
			'Every OWASP LLM risk reproduced or explicitly ruled out',
			'Attack success measured before and after, with usefulness',
			'Defences retested by an attacker who knows them',
		],
	},
	19: {
		title: 'Agent security',
		doneWhen: [
			'Gateway evaluated on AgentDojo for security and utility',
			'Adaptive attacks reported, including the ones that succeed',
			'One contribution merged, or one disclosure acknowledged',
		],
	},
	20: {
		title: 'AI governance and assurance',
		doneWhen: [
			'Each AI risk has an owner, control, test and evidence',
			'Dates checked against the current legal text',
		],
	},
};

export const CAPSTONE: Module = {
	title: 'Research, specialisation and my profile',
	doneWhen: [
		'Work reviewed by someone qualified who does not know me well',
		'Portfolio leads with three case studies: agent security, secure engineering, audit',
		'I can defend every claim on my resume with an artifact',
	],
};

// Module numbers are labels. This is the order, one array per step.
export const STEPS: number[][] = [
	[1],
	[3, 2],
	[4, 6],
	[5, 16],
	[7, 17],
	[8, 9],
	[10],
	[13, 18],
	[14, 11],
	[12, 19],
	[15],
	[20],
];
