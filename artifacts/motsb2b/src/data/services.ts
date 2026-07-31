import { Target, Phone, TrendingUp, Users, Headphones, Handshake } from 'lucide-react';

export const coreServices = [
  {
    id: 'lead-generation',
    name: 'Lead Generation',
    icon: TrendingUp,
    short_description: 'Multi-channel outreach targeting decision-makers in your target industries. Build a consistent flow of qualified prospects.',
    full_description: 'Multi-channel outreach targeting decision-makers in your target industries. We build ICP profiles, execute email, LinkedIn, and cold calling sequences, and deliver qualified leads with complete handoff documentation.',
    what_included: [
      'ICP development and target market mapping',
      'Target account list building and validation',
      'Outreach sequence creation and testing',
      'Email + LinkedIn + cold calling execution',
      'Lead qualification and sales handoff',
    ],
    who_for: [
      'Manufacturers struggling with inconsistent lead flow',
      'Companies moving beyond referral-only pipeline',
      'Businesses needing scalable demand generation',
    ],
    image: 'serviceLeadGen',
  },
  {
    id: 'abm',
    name: 'Account-Based Marketing',
    icon: Target,
    short_description: 'Precision targeting of specific high-value companies and decision-makers — not mass outreach. Built for complex B2B deals.',
    full_description: 'Account-Based Marketing targets specific companies, decision-makers, and high-value dream customers — not mass-market spray. We map stakeholders, personalize outreach, and track progress account-by-account.',
    what_included: [
      'Target account selection and prioritization',
      'Stakeholder mapping within each account',
      'Personalized multi-touch outreach sequences',
      'Account-specific messaging and positioning',
      'Progress tracking and engagement analytics per account',
    ],
    who_for: [
      'Companies with specific high-value "dream customer" targets',
      'Businesses selling complex or high-ticket B2B products',
      'Organizations wanting premium positioning over volume',
    ],
    image: 'serviceABM',
  },
  {
    id: 'appointment-setting',
    name: 'Appointment Setting',
    icon: Phone,
    short_description: 'Converting qualified prospects into booked meetings with your sales team. End-to-end scheduling and confirmation management.',
    full_description: 'We convert qualified prospects into booked meetings with your sales team. Includes prospect qualification, follow-up sequences, meeting scheduling, confirmation, and no-show recovery.',
    what_included: [
      'Prospect qualification against your criteria',
      'Follow-up sequence management and persistence',
      'Meeting scheduling and calendar coordination',
      'Handoff documentation and briefing notes',
      'No-show follow-up and rescheduling',
    ],
    who_for: [
      'Companies with a sales team that needs a consistent flow of qualified meetings',
      'Businesses where closing happens in consultations or demos',
      'Organizations wanting to maximize sales team productivity',
    ],
    image: 'serviceAppointment',
  },
  {
    id: 'demand-generation',
    name: 'Demand Generation',
    icon: Users,
    short_description: 'Building awareness and pipeline among decision-makers in your target market. Multi-channel visibility and engagement.',
    full_description: 'Build awareness and pipeline among decision-makers in your target market. We execute multi-channel awareness campaigns, industrial marketing visibility, stakeholder engagement, and pipeline reporting.',
    what_included: [
      'Multi-channel awareness campaigns across email, LinkedIn, calling',
      'Industrial marketing visibility building',
      'Stakeholder engagement and relationship development',
      'Content-aligned outreach sequences',
      'Pipeline reporting and performance tracking',
    ],
    who_for: [
      'Businesses launching into new segments or geographies',
      'Companies building visibility in new markets',
      'Organizations strengthening brand presence in industrial sectors',
    ],
    image: 'serviceDemandGen',
  },
  {
    id: 'sdr-outsourcing',
    name: 'SDR Outsourcing',
    icon: Headphones,
    short_description: 'A fully managed outbound Sales Development Representative function. Deploy SDR capacity without hiring overhead.',
    full_description: 'A fully managed outbound Sales Development Representative function. We deploy SDR teams, develop ICP and messaging, execute outreach, report on pipeline, and integrate with your CRM.',
    what_included: [
      'SDR team deployment and training',
      'ICP and messaging development',
      'Outreach execution across all channels',
      'Pipeline reporting and analytics',
      'CRM integration and data hygiene support',
    ],
    who_for: [
      'Companies that need SDR capacity without hiring and management overhead',
      'Businesses testing new markets before committing internal resources',
      'Organizations scaling outbound without expanding headcount',
    ],
    image: 'serviceSDR',
  },
  {
    id: 'sales-outsourcing',
    name: 'Sales Outsourcing',
    icon: Handshake,
    short_description: 'End-to-end sales execution — from prospecting to close support. Full-cycle sales process management for new markets.',
    full_description: 'End-to-end sales execution — from prospecting to close support. We manage the full sales cycle, execute market entry strategies, provide territory coverage, and strengthen your sales process.',
    what_included: [
      'Full-cycle sales process management',
      'Market entry execution and strategy',
      'Territory coverage and account ownership',
      'Conversion optimization and deal support',
      'Sales process strengthening and documentation',
    ],
    who_for: [
      'Businesses entering new markets without local sales teams',
      'Companies lacking structured sales capabilities',
      'Organizations needing sales execution without building infrastructure',
    ],
    image: 'serviceSalesOutsourcing',
  },
];

export const supportingServices = [
  'Inside Sales',
  'Market Research',
  'Multi-Channel Outreach',
  'Sales Process Strengthening',
  'Pipeline Visibility Building',
  'Industrial Marketing Visibility',
  'Follow-Up Management',
  'Decision-Maker Targeting',
];

export const outreachChannels = [
  'Email',
  'Cold Calling',
  'LinkedIn',
  'WhatsApp',
  'Direct Visits',
];
