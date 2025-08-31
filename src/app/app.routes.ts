import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BrowserModule } from '@angular/platform-browser';
import { HomeComponent } from './component/home/home.component';
import { StoryComponent } from './component/story/story.component';
import { SendStoryComponent } from './component/send-story/send-story.component';

export const routes: Routes = [

    { path: '', component: HomeComponent },
    { path: "home", component: HomeComponent },
    { path: "story/:id", component: StoryComponent },
    { path: 'add-story', component: SendStoryComponent },
    { path: '**', redirectTo: '' }
];

@NgModule({
    imports: [RouterModule.forRoot(routes),
        BrowserModule
    ],
    exports: [RouterModule]
})

export class AppRoutingModule { }
