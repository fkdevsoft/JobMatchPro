import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { JobDescriptionComponent } from './components/job-description/job-description.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, JobDescriptionComponent],
  template: `
    <div class="container-fluid p-4">
      <h1 class="mb-4">Job Description Management</h1>
      <app-job-description></app-job-description>
    </div>
  `
})
export class AppComponent {
  title = 'Job Description Management';
}

