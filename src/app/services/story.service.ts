import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root' // Ensures this service is available application-wide
})
export class StoryService {
  private apiUrl = 'http://localhost:3000/stories'; // Adjust the API URL if needed

  constructor(private http: HttpClient) {}

  getStories(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  getStoryById(id: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/${id}`);
  }
}
