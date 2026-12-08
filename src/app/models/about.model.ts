import type { IconName } from './icon.model';

export interface ProgramStat {
  readonly id: string;
  readonly value: string;
  readonly label: string;
  readonly icon: IconName;
}

export interface AboutPillar {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly icon: IconName;
}

export interface AboutContent {
  readonly eyebrow: string;
  readonly title: string;
  readonly description: readonly string[];
  readonly mission: string;
  readonly vision: string;
  readonly pillars: readonly AboutPillar[];
  readonly stats: readonly ProgramStat[];
}
