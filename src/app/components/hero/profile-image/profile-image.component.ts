import { Component } from '@angular/core';

@Component({
  selector: 'app-profile-image',
  standalone: true,
  template: `
    <div class="profile-card">
      <div class="profile-inner">
        <img 
          src="assets/profile-photo.png" 
          alt="Portrait of Aryan Karpe" 
          class="profile-photo"
          width="320"
          height="320"
          fetchpriority="high"
          loading="eager"
        >
      </div>
    </div>
  `,
  styleUrl: './profile-image.component.scss'
})
export class ProfileImageComponent {}
