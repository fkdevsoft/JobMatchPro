import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { JobDescriptionComponent } from './components/job-description/job-description.component';
import { CvMatchComponent } from './components/cv-match/cv-match.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule, JobDescriptionComponent, CvMatchComponent],
  template: `
    <div class="container-fluid p-4">
      <h1 class="mb-4">Job Match Pro</h1>
      
      <ul class="nav nav-tabs mb-4">
        <li class="nav-item">
          <a class="nav-link" [class.active]="activeTab === 'jd'" (click)="setActiveTab('jd')" href="javascript:void(0)">
            Job Descriptions
          </a>
        </li>
        <li class="nav-item">
          <a class="nav-link" [class.active]="activeTab === 'cv'" (click)="setActiveTab('cv')" href="javascript:void(0)">
            CV Match
          </a>
        </li>
      </ul>

      <div *ngIf="activeTab === 'jd'">
        <app-job-description></app-job-description>
      </div>

      <div *ngIf="activeTab === 'cv'">
        <app-cv-match></app-cv-match>
      </div>
    </div>
  `
})
export class AppComponent {
  title = 'Job Match Pro';
  activeTab: 'jd' | 'cv' = 'jd';

  setActiveTab(tab: 'jd' | 'cv'): void {
    this.activeTab = tab;
  }
}

