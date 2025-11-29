import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { JobDescription } from '../models/job-description.model';

@Injectable({
  providedIn: 'root'
})
export class JobDescriptionService {
  private apiUrl = 'http://localhost:3000/api/jds';

  constructor(private http: HttpClient) { }

  getJDs(): Observable<JobDescription[]> {
    return this.http.get<JobDescription[]>(this.apiUrl);
  }

  addJD(title: string, file: File): Observable<JobDescription> {
    const formData = new FormData();
    formData.append('title', title);
    formData.append('file', file);
    return this.http.post<JobDescription>(this.apiUrl, formData);
  }

  deleteJD(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}

