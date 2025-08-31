import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { StoryService } from '../../services/story.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  standalone :true,
  styleUrls: ['./home.component.css'],
  imports: [CommonModule]
})
export class HomeComponent  {
  stories: any[] = [];

  constructor(private router: Router , private storyService : StoryService) {}

  ngOnInit(): void {
    this.fetchStories();
  }

  fetchStories(): void {
    this.storyService.getStories().subscribe((data) => {
      this.stories = data;
    });
  }
  
    navigateToStory(storyId: number): void {
      this.router.navigate(['/story', storyId]);
    }
  
}
