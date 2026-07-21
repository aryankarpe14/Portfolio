import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { PortfolioDataService } from '../../services/portfolio-data.service';
import { ProfileImageComponent } from './profile-image/profile-image.component';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule, ProfileImageComponent],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss'
})
export class HeroComponent implements OnInit {
  private portfolioService = inject(PortfolioDataService);
  private router = inject(Router);
  
  name = '';
  headline = '';
  personalInfo: any;

  ngOnInit() {
    this.name = this.portfolioService.personalInfo.name;
    this.headline = this.portfolioService.personalInfo.headline;
    this.personalInfo = this.portfolioService.personalInfo;
  }

  scrollToSection(sectionId: string) {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }

  navigateTo(route: string) {
    this.router.navigate([route]);
  }
}
