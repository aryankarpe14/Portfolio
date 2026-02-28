import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioDataService } from '../../services/portfolio-data.service';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutComponent implements OnInit {
  private portfolioService = inject(PortfolioDataService);
  
  aboutMe = '';
  education: any;

  ngOnInit() {
    this.aboutMe = this.portfolioService.aboutMe;
    this.education = this.portfolioService.education;
  }
}
