import { Component } from '@angular/core';
import { Router } from '@angular/router'; 

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css'],
  standalone: true  // Marking it as a standalone component
})
export class FooterComponent {
  constructor(private router: Router) {}

  navigateToSendStory(): void {
    this.router.navigate(['/add-story']);
  }
}