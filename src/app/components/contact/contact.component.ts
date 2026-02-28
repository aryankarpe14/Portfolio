import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioDataService } from '../../services/portfolio-data.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent implements OnInit {
  private portfolioService = inject(PortfolioDataService);
  
  personalInfo: any;

  ngOnInit() {
    this.personalInfo = this.portfolioService.personalInfo;
  }
}
