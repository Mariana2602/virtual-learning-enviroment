import type { IconName } from './icon.model';

export interface ServiceItem {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly icon: IconName;
  readonly topics: readonly string[];
  readonly featured: boolean;
}
