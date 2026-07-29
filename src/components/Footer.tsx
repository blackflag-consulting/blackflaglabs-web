import { site } from '../data/content'
import { BrandMark } from './icons/BrandMark'
import { GitHubIcon, LinkedInIcon } from './icons/SocialIcons'

const socialLinks = [
  {
    href: site.social.linkedin,
    label: `${site.name} on LinkedIn`,
    Icon: LinkedInIcon,
  },
  {
    href: site.social.github,
    label: `${site.name} on GitHub`,
    Icon: GitHubIcon,
  },
]

export function Footer() {
  return (
    <footer className="border-line border-t bg-black px-6 py-14">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex items-center gap-2.5">
            <BrandMark className="text-accent h-5 w-5" />
            <span className="font-semibold tracking-tight text-white">
              {site.legalName}
            </span>
          </div>
          <p className="mt-3 text-sm">{site.tagline}</p>
          <p className="text-muted/60 mt-6 text-xs">
            &copy; {new Date().getFullYear()} {site.legalName}
          </p>
        </div>

        <ul className="flex items-center gap-3">
          {socialLinks.map(({ href, label, Icon }) => (
            <li key={href}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="border-line hover:border-accent/50 inline-flex h-10 w-10 items-center justify-center rounded-lg border transition-colors hover:text-white"
              >
                <span className="sr-only">{label}</span>
                <Icon />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
