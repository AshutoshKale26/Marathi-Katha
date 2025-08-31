import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
navigateToStory(arg0: any) {
throw new Error('Method not implemented.');
}
  stories = [
    { id: 1, title: 'First Story', date: '2023-01-01', excerpt: 'This is the first story.', category: 'Category 1' },
    { id: 2, title: 'Second Story', date: '2023-02-01', excerpt: 'This is the second story.', category: 'Category 2' }
  ];
}