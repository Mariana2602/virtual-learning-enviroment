export type SectionHref = '#inicio' | '#servicios' | '#portafolio' | '#contacto';

export interface NavLink {
  readonly id: string;
  readonly label: string;
  readonly href: SectionHref;
}
