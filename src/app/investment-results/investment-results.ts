import { Component } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { InvestmentService } from './investment.service';

@Component({
  selector: 'app-investment-results',
  templateUrl: './investment-results.html',
  styleUrls: ['./investment-results.css'],
  imports: [CurrencyPipe],
})
export class InvestmentResultsComponent {
  constructor(private investmentService: InvestmentService) {}

  get results() {
    return this.investmentService.results();
  }
}
