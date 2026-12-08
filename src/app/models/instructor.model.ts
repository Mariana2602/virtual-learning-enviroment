export interface Instructor {
  readonly id: string;
  readonly name: string;
  readonly role: string;
  readonly bio: string;
  readonly initials: string;
  readonly focus: readonly string[];
}
