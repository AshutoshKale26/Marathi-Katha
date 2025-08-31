import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { StoryService } from '../../services/story.service';

@Component({
  selector: 'app-story',
  templateUrl: './story.component.html',
  styleUrls: ['./story.component.css']
})
export class StoryComponent implements OnInit {
  story: any;

  constructor(private route: ActivatedRoute, private storyService: StoryService) {}

  ngOnInit(): void {
    const storyId = this.route.snapshot.paramMap.get('id');
    if (storyId) {
      this.fetchStoryDetails(+storyId);
    }
  }

  fetchStoryDetails(id: number): void {
    this.storyService.getStoryById(id).subscribe((data) => {
      this.story = data;
    });
  }
}