import { Component } from '@angular/core';

@Component({
  selector: 'app-profile-card',
  imports: [],
  templateUrl: './profile-card.html',
  styleUrl: './profile-card.css'
})
export class ProfileCard {

  cardTitle = 'A Little About Me';

  description = 'I am a student learning to build modern web applications with Angular. I enjoy being creative, learning new skills, and creating meaningful projects.';

}
