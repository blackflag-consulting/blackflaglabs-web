export type ServiceId =
  | 'architecture'
  | 'iac'
  | 'migration'
  | 'devops'
  | 'observability'
  | 'optimization'
  | 'security'
  | 'blockchain'

export type PlatformId = 'aws' | 'gcp' | 'azure'

export interface Service {
  id: ServiceId
  title: string
  description: string
}

export interface Platform {
  id: PlatformId
  name: string
  abbreviation: string
  description: string
}

export interface NavItem {
  href: string
  label: string
}

/**
 * Single source of truth for every piece of copy on the site. Editing the
 * contact email or social links here updates them everywhere they appear.
 */
export const site = {
  name: 'Black Flag Labs',
  legalName: 'Black Flag Labs S.L.',
  tagline: 'Cloud Infrastructure Consulting',
  description:
    'Black Flag Labs S.L. helps businesses design, build and optimize secure, scalable cloud infrastructure across AWS, Google Cloud and Microsoft Azure.',
  contactEmail: 'contact@blackflaglabs.com',
  social: {
    linkedin: 'https://www.linkedin.com/company/blackflaglabs',
    github: 'https://github.com/blackflag-consulting',
  },
} as const

export const navItems: NavItem[] = [
  { href: '#home', label: 'Home' },
  { href: '#services', label: 'Services' },
  { href: '#technologies', label: 'Technologies' },
  { href: '#contact', label: 'Contact' },
]

export const hero = {
  eyebrow: 'Cloud & DevOps consultancy',
  headline: 'Cloud Infrastructure & DevOps Consulting',
  subheadline:
    'We help businesses design, build and optimize secure, scalable cloud infrastructure across AWS, Google Cloud and Microsoft Azure.',
  primaryCta: { label: 'Contact Us', href: '#contact' },
  secondaryCta: { label: 'Our Services', href: '#services' },
} as const

export const services: Service[] = [
  {
    id: 'architecture',
    title: 'Cloud Architecture',
    description:
      'Design scalable, resilient cloud platforms following industry best practices.',
  },
  {
    id: 'iac',
    title: 'Infrastructure as Code',
    description:
      'Automate infrastructure using Terraform and modern DevOps workflows.',
  },
  {
    id: 'migration',
    title: 'Cloud Migration',
    description:
      'Move applications and workloads safely to the cloud with minimal downtime.',
  },
  {
    id: 'devops',
    title: 'DevOps & CI/CD',
    description:
      'Build automated deployment pipelines for faster and safer software delivery.',
  },
  {
    id: 'observability',
    title: 'Observability & Monitoring',
    description:
      'Gain clear visibility into production with metrics, logs, traces and meaningful alerting.',
  },
  {
    id: 'optimization',
    title: 'Cloud Optimization',
    description: 'Improve performance while reducing cloud costs.',
  },
  {
    id: 'security',
    title: 'Cloud Security',
    description:
      'Implement secure cloud environments following industry standards and best practices.',
  },
  {
    id: 'blockchain',
    title: 'Blockchain Node Infrastructure',
    description:
      'Deploy and operate validator and RPC nodes with high availability and automated recovery.',
  },
]

export const platforms: Platform[] = [
  {
    id: 'aws',
    name: 'Amazon Web Services',
    abbreviation: 'AWS',
    description:
      'Well-Architected workloads, multi-account landing zones and cost-aware scaling.',
  },
  {
    id: 'gcp',
    name: 'Google Cloud Platform',
    abbreviation: 'GCP',
    description:
      'Container-native platforms on GKE with managed data and networking services.',
  },
  {
    id: 'azure',
    name: 'Microsoft Azure',
    abbreviation: 'Azure',
    description:
      'Enterprise integration, hybrid identity and governed subscription design.',
  },
]

export const technologiesNote =
  'We design cloud solutions using modern infrastructure and DevOps practices.'

export const techBadges: string[] = [
  'Terraform',
  'Docker',
  'Kubernetes',
  'GitHub Actions',
  'GitLab CI',
  'Linux',
  'Networking',
  'Cloud Security',
  'Blockchain Nodes',
]

export const about = {
  title: 'About Black Flag Labs',
  body: 'Black Flag Labs S.L. is a technology consulting company specializing in cloud infrastructure, DevOps and modern platform engineering. We help organizations build reliable, secure and scalable cloud environments while adopting automation and infrastructure best practices.',
} as const

export const contact = {
  title: "Let's Build Something Reliable",
  body: "Looking for help with cloud infrastructure or DevOps? We'd love to hear about your project.",
  submitLabel: 'Send Message',
} as const
