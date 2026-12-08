import { Component, input, output } from '@angular/core';
import type { Project } from '../../../models/project.model';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-project-card',
  imports: [Icon],
  templateUrl: './project-card.html',
})
export class ProjectCard {
  readonly project = input.required<Project>();
  readonly selected = output<Project>();
}
