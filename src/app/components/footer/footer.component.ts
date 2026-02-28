import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PortfolioDataService } from '../../services/portfolio-data.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent implements OnInit {
  private portfolioService = inject(PortfolioDataService);
  
  personalInfo: any;
  currentYear = new Date().getFullYear();

  ngOnInit() {
    this.personalInfo = this.portfolioService.personalInfo;
  }
}
