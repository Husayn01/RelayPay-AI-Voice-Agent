export const VAPI_PUBLIC_KEY = import.meta.env.VITE_VAPI_PUBLIC_KEY || '69a73d56-6eef-4e61-9d7e-e589672a7a7d'

export const N8N_CHAT_WEBHOOK = import.meta.env.VITE_N8N_CHAT_WEBHOOK || 'https://cohort2pod3.app.n8n.cloud/webhook/relaypay-voice-agent-support'

export const assistants = [
  {
    id: 'amara',
    name: 'Amara Osei',
    role: 'Payments Specialist',
    avatar: '/avatar-amara.png',
    assistantId: import.meta.env.VITE_VAPI_ASSISTANT_AMARA || '',
    description: 'Expert in cross-border payment processing, transfer timelines, fees, and payout troubleshooting across African corridors.',
    specialties: ['Cross-border Payments', 'Payout Timelines', 'Transfer Fees'],
    available: true,
  },
  {
    id: 'daniel',
    name: 'Daniel Adeyemi',
    role: 'General Support',
    avatar: '/avatar-daniel.png',
    assistantId: import.meta.env.VITE_VAPI_ASSISTANT_DANIEL || '',
    description: 'Your go-to for onboarding, account setup, dashboard navigation, and general product questions.',
    specialties: ['Onboarding', 'Account Setup', 'Product Navigation'],
    available: true,
  },
  {
    id: 'fatima',
    name: 'Fatima Hassan',
    role: 'Billing & Compliance',
    avatar: '/avatar-fatima.png',
    assistantId: import.meta.env.VITE_VAPI_ASSISTANT_FATIMA || '',
    description: 'Handles invoicing, multi-currency billing, compliance documentation, and regulatory inquiries.',
    specialties: ['Invoicing', 'Compliance', 'Multi-currency Billing'],
    available: true,
  },
]
