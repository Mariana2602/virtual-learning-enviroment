import type { IconName } from './icon.model';

export interface Brand {
  readonly name: string;
  readonly shortName: string;
  readonly program: string;
  readonly tagline: string;
}

export interface SocialLink {
  readonly id: string;
  readonly label: string;
  readonly href: string;
  readonly icon: IconName;
}

export interface ContactInfo {
  readonly email: string;
  readonly phone: string;
  readonly location: string;
  readonly schedule: string;
}
