export const profile = {
    name: 'Eswaramoorthy S',
    shortName: 'Eswar',
    role: 'Senior Full Stack Engineer',
    company: 'Optum Global Solutions',
    location: 'Bangalore, India',
    experience: '6+ years',
    email: 'smeswaramoorthy@gmail.com',
    github: 'https://github.com/EswaramoorthyS',
    linkedin: 'https://www.linkedin.com/in/eswaramoorthy-s-full-stack-developer/',
    summary: 'Building thoughtful mobile and web experiences across healthcare, payments, and financial services. From accessible interfaces to the systems and delivery workflows behind them.',
} as const;
export type ProfessionalProject = {
    id: string;
    name: string;
    sector: string;
    headline: string;
    period: string;
    context: string;
    contribution: string;
    highlights: readonly string[];
    tags: readonly string[];
    visual: 'pharmacy' | 'healthcare' | 'energy';
    website?: string;
};
export const professionalProjects: readonly ProfessionalProject[] = [
    {
        id: 'optum-rx', name: 'Optum Rx', sector: 'Healthcare · Pharmacy',
        headline: 'Making the everyday easier to manage.', period: 'Mar 2026 — Present',
        context: 'Consumer-facing pharmacy order management for iOS and Android.',
        contribution: 'As a Senior Full Stack Engineer at Optum Global Solutions, I develop React Native features that help consumers track and manage pharmacy orders.',
        highlights: ['Test and improve screen-reader experiences with VoiceOver on physical iOS devices and TalkBack on Android.', 'Troubleshoot CI/CD failures to support stable builds and releases.'],
        tags: ['React Native', 'iOS & Android', 'Accessibility', 'CI/CD'], visual: 'pharmacy',
    },
    {
        id: 'sentara', name: 'Sentara Healthcare', sector: 'Healthcare · Mobile & web',
        headline: 'A more connected healthcare experience.', period: 'Sep 2024 — Aug 2025',
        context: 'Mobile and web experiences supporting health insurance, appointments, and access to medicines in the US.',
        contribution: 'Contributed to React Native and React experiences with Azure Health Bot assistance during my time at Infinite Computer Solutions.',
        highlights: ['Connected conversational assistance with mobile and web journeys.', 'Worked across disciplines to translate healthcare requirements into usable interfaces.'],
        tags: ['React Native', 'React', 'Azure Health Bot'], visual: 'healthcare', website: 'https://www.sentara.com/',
    },
    {
        id: 'keppel', name: 'Keppel Electric', sector: 'Utilities · Payments',
        headline: 'Clearer journeys, from bill to payment.', period: 'Jun 2023 — Aug 2024',
        context: 'Singapore-region mobile and web bill payments, subscription packages, and role-based workflows.',
        contribution: 'Delivered UI and transaction-workflow improvements through Lancesoft’s client assignment at SoftwareONE, working with business requirements and change requests.',
        highlights: ['Supported user, admin, and retail experiences with regional payment controls.', 'Maintained repositories and supported application delivery through Azure DevOps and Jira Kanban.'],
        tags: ['React Native', 'React', 'Angular', 'MySQL', 'Azure DevOps'], visual: 'energy', website: 'https://www.keppelelectric.com/',
    },
];
export const additionalContributions = [
    { name: 'Kotak Mahindra Bank', focus: 'Mobile & web', description: 'Contributed to customer-login interfaces using React Native, with Firebase analytics and push notifications, plus payment-related integrations.', tags: ['React Native', 'React', 'Firebase'] },
    { name: 'Virtual Trading', focus: 'Mobile & web', description: 'Contributed to stock-market application experiences for buying, selling, and viewing current market prices.', tags: ['Mobile development', 'Web development', 'Financial services'] },
    { name: 'Review IT', focus: 'Full stack', description: 'Worked across React and React Native frontends, an admin website, and a Sails.js/Node.js backend with MySQL.', tags: ['React', 'React Native', 'Sails.js', 'MySQL'] },
    { name: 'RapidEvCharge', focus: 'EV charging', description: 'Developed interfaces, APIs, and database functionality connecting EV owners with charging stations, including slot reservations and payment modules.', tags: ['Mobile & web', 'APIs', 'Databases'] },
] as const;
export type Experience = {
    id: string;
    company: string;
    position: string;
    location?: string;
    start: string;
    end?: string;
    period: string;
    current?: boolean;
    assignment?: string;
    website?: string;
    websiteLabel?: string;
    points: readonly string[];
    tags: readonly string[];
};
export const experience: readonly Experience[] = [
    { id: 'optum', company: 'Optum Global Solutions', position: 'Senior Full Stack Engineer', location: 'Bangalore', start: '2026-03', period: 'Mar 2026 — Present', current: true,
        points: ['Develop React Native pharmacy order-management features for Optum Rx across iOS and Android.', 'Test and resolve screen-reader issues using VoiceOver on physical iOS devices and TalkBack on Android.', 'Troubleshoot CI/CD pipelines and evaluate AI-assisted development tools for the team’s workflow.'], tags: ['React Native', 'Accessibility', 'CI/CD'] },
    { id: 'infinite', company: 'Infinite Computer Solutions (India) Limited', position: 'Technical Lead', location: 'Bangalore', start: '2024-09', end: '2026-03', period: 'Sep 2024 — Mar 2026', website: 'https://www.infinite.com',
        points: ['Led mobile and web chatbot solution design, collaborating with cross-functional teams on requirements and delivery.', 'Focused on scalable architecture, development practices, and team mentorship.'], tags: ['Mobile & web', 'Chatbots', 'Technical leadership'] },
    { id: 'lancesoft', company: 'Lancesoft India Pvt Ltd', position: 'Senior Software Engineer', assignment: 'Client assignment: SoftwareONE India Pvt Ltd', location: 'Bangalore', start: '2023-06', end: '2024-08', period: 'Jun 2023 — Aug 2024', website: 'https://www.softwareone.com', websiteLabel: 'SoftwareONE client website',
        points: ['Worked on Singapore-region bill-payment applications, business requirements, and change requests.', 'Improved web/mobile interfaces and payment-transaction workflows, supporting project delivery with Azure DevOps.'], tags: ['React Native', 'React', 'Angular', 'MySQL'] },
    { id: 'market-simplified', company: 'Market Simplified India Limited', position: 'Software Engineer', location: 'Chennai', start: '2021-11', end: '2023-06', period: 'Nov 2021 — Jun 2023', website: 'https://marketsimplified.com/',
        points: ['Contributed to banking and securities mobile applications, including SBI and Kotak projects.', 'Built frontend experiences with Flutter/Dart and Bloc, React Native, and React.'], tags: ['Flutter', 'Bloc', 'React Native', 'React'] },
    { id: 'mindset', company: 'Mindset Software Technologies Private Limited', position: 'Full Stack Software Developer', location: 'Chennai', start: '2020-09', end: '2021-11', period: 'Sep 2020 — Nov 2021', website: 'https://mindsetechnologies.com',
        points: ['Developed cross-platform apps and admin web interfaces across frontend and backend.', 'Connected React/React Native experiences with Sails.js, Node.js, and MySQL.'], tags: ['React', 'React Native', 'Sails.js', 'MySQL'] },
    { id: 'fenfeo', company: 'Fenfeo Automation Private Limited', position: 'Software Developer', location: 'Chennai', start: '2019-08', end: '2020-09', period: 'Aug 2019 — Sep 2020', website: 'https://www.rapidevcharge.com',
        points: ['Worked on RapidEvCharge, connecting EV owners with charging stations through web and mobile apps.', 'Developed UI, APIs, and database features for charging-slot reservations and payment modules.'], tags: ['Mobile & web', 'APIs', 'Databases'] },
    { id: 'freelance', company: 'Freelance', position: 'Junior Developer', start: '2018', end: '2019', period: '2018 — 2019',
        points: ['Built user interfaces, database schemas, backend scripts, and API integrations.', 'Developed a practical approach to understanding problems and delivering clear digital solutions.'], tags: ['Frontend', 'Backend', 'Problem-solving'] },
];
export const skillGroups = [
    { name: 'Mobile', description: 'Interfaces that feel at home on a phone.', skills: ['React Native', 'Flutter & Dart', 'Bloc', 'iOS & Android', 'NativeBase', 'In-app purchases'] },
    { name: 'Frontend', description: 'From component architecture to the last pixel.', skills: ['React', 'Redux Toolkit', 'TypeScript', 'JavaScript / ES6', 'HTML & CSS', 'Tailwind CSS', 'Material UI', 'Angular', 'Vue.js'] },
    { name: 'Backend & data', description: 'The connections behind the experience.', skills: ['Node.js', 'Express', 'Sails.js', 'MySQL', 'MongoDB', 'REST APIs', 'Amazon S3'] },
    { name: 'Delivery & quality', description: 'Care that continues past the code.', skills: ['Azure DevOps', 'Git & GitHub', 'Bitbucket', 'Jest', 'CI/CD', 'VoiceOver', 'TalkBack', 'Docker', 'Kubernetes'] },
    { name: 'Conversational interfaces', description: 'Assistance across mobile and web journeys.', skills: ['Azure Health Bot', 'Chatbot integration', 'Chat support', 'Cross-functional delivery', 'Team mentorship'] },
] as const;
export const education = [
    { school: 'Angel College of Engineering and Technology', affiliation: 'Anna University', qualification: 'BE/B.Tech · Computer Science and Engineering', period: 'Jun 2015 — May 2019', result: 'A+ · First Class', website: 'https://angelcollege.edu.in' },
    { school: 'Shanthi Nikethan Higher Secondary School', affiliation: '', qualification: 'SSLC / HSC · Computer Science', period: 'Jun 2012 — May 2015', result: 'A+ · 91%', website: '' },
] as const;
export const codingProfiles = [
    { name: 'GitHub', detail: 'Projects & source code', url: profile.github },
    { name: 'LeetCode', detail: 'Problem-solving practice', url: 'https://leetcode.com/u/EswararamoorthyS/' },
    { name: 'HackerRank', detail: 'Coding & problem-solving profile', url: 'https://www.hackerrank.com/profile/smeswaramoorthy' },
] as const;
export const socialLinks = [
    { name: 'GitHub', url: profile.github },
    { name: 'LinkedIn', url: profile.linkedin },
    { name: 'X', url: 'https://x.com/Eswar_officil' },
] as const;
