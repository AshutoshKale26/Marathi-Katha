import { HttpClient } from '@angular/common/http';
import { Component , OnInit} from '@angular/core';
import { Router } from '@angular/router'; 
import { Form } from '@angular/forms';

@Component({
  selector: 'app-send-story',
  templateUrl: './send-story.component.html',
  styleUrl: './send-story.component.css'
})
export class SendStoryComponent implements OnInit {

  story = {
    title: '',
    content: '',
    category: '',
  };

  ngOnInit(): void {
    // Initialize component if needed
  }

  constructor(private http: HttpClient, private router: Router) {}

  onSubmit(): void {
    this.http.post('http://localhost:3000/stories', this.story)
      .subscribe(response => {
        console.log('Story successfully added!', response);
        this.router.navigate(['/']); // Redirect to the home or stories page after submission
      }, error => {
        console.error('Error adding story', error);
      });
  }
}
