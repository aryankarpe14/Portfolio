import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioDataService } from '../../services/portfolio-data.service';

@Component({
  selector: 'app-achievements',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './achievements.component.html',
  styleUrl: './achievements.component.scss'
})
export class AchievementsComponent implements OnInit {
  private portfolioService = inject(PortfolioDataService);
  
  achievementsIntro: string = '';
  achievements: any[] = [];

  ngOnInit() {
    this.achievementsIntro = this.portfolioService.achievementsIntro;
    this.achievements = this.portfolioService.achievements;
  }
}
