import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { JobDescriptionService } from '../../services/job-description.service';
import { JobDescription } from '../../models/job-description.model';

@Component({
  selector: 'app-job-description',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './job-description.component.html',
  styleUrls: ['./job-description.component.css']
})
export class JobDescriptionComponent implements OnInit {
  jds: JobDescription[] = [];
  showModal = false;
  jdTitle = '';
  selectedFile: File | null = null;
  fileName = '';
  isLoading = false;
  errorMessage = '';

  constructor(private jdService: JobDescriptionService) { }

  ngOnInit(): void {
    this.loadJDs();
  }

  loadJDs(): void {
    this.isLoading = true;
    this.jdService.getJDs().subscribe({
      next: (data) => {
        this.jds = data;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading JDs:', error);
        this.errorMessage = 'Failed to load job descriptions';
        this.isLoading = false;
      }
    });
  }

  openModal(): void {
    this.showModal = true;
    this.jdTitle = '';
    this.selectedFile = null;
    this.fileName = '';
    this.errorMessage = '';
  }

  closeModal(): void {
    this.showModal = false;
    this.jdTitle = '';
    this.selectedFile = null;
    this.fileName = '';
    this.errorMessage = '';
    this.loadJDs();
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      const allowedTypes = ['application/pdf', 'application/msword', 
                           'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
      const allowedExts = ['.pdf', '.doc', '.docx'];
      const ext = file.name.toLowerCase().substring(file.name.lastIndexOf('.'));

      if (allowedTypes.includes(file.type) || allowedExts.includes(ext)) {
        this.selectedFile = file;
        this.fileName = file.name;
        this.errorMessage = '';
      } else {
        this.errorMessage = 'Only PDF and DOC files are allowed';
        this.selectedFile = null;
        this.fileName = '';
        input.value = '';
      }
    }
  }

  addJD(): void {
    if (!this.jdTitle.trim()) {
      this.errorMessage = 'Title is required';
      return;
    }

    if (this.jdTitle.length > 100) {
      this.errorMessage = 'Title must be 100 characters or less';
      return;
    }

    if (!this.selectedFile) {
      this.errorMessage = 'Please select a file';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    this.jdService.addJD(this.jdTitle.trim(), this.selectedFile).subscribe({
      next: () => {
        this.closeModal();
        this.loadJDs();
      },
      error: (error) => {
        console.error('Error adding JD:', error);
        this.errorMessage = error.error?.error || 'Failed to add job description';
        this.isLoading = false;
      }
    });
  }

  deleteJD(id: number): void {
    if (confirm('Are you sure you want to delete this job description?')) {
      this.isLoading = true;
      this.jdService.deleteJD(id).subscribe({
        next: () => {
          this.loadJDs();
        },
        error: (error) => {
          console.error('Error deleting JD:', error);
          this.errorMessage = 'Failed to delete job description';
          this.isLoading = false;
        }
      });
    }
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }
}

