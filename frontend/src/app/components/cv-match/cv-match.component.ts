import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-cv-match',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './cv-match.component.html',
  styleUrls: ['./cv-match.component.css']
})
export class CvMatchComponent {
  selectedFile: File | null = null;
  fileName = '';
  showSearchResult = false;
  errorMessage = '';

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

  onCancel(): void {
    this.selectedFile = null;
    this.fileName = '';
    this.showSearchResult = false;
    this.errorMessage = '';
    // Reset file input
    const fileInput = document.getElementById('cvFileInput') as HTMLInputElement;
    if (fileInput) {
      fileInput.value = '';
    }
  }

  onSearch(): void {
    if (!this.selectedFile) {
      this.errorMessage = 'Please select a file first';
      return;
    }
    
    this.errorMessage = '';
    this.showSearchResult = true;
  }
}

