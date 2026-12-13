import { Component } from '@angular/core';
import { Header } from './header/header';
import { InvestmentInput } from './investment-input/investment-input';
import { InvestmentResultsService } from './investment-results/InvestmentResultsService';
import { InvestmentInputModel } from './investment-input/investment-input.model';
import { InvestmentResultsComponent } from './investment-results/investment-results';
import { InvestmentResultModel } from './investment-results/investment-results.model';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  imports: [Header, InvestmentInput, InvestmentResultsComponent],
})
export class App {
  results?: InvestmentResultModel[];

  constructor(private investmentResultsService: InvestmentResultsService) {}

  onCalculate(investmentInput: InvestmentInputModel) {
    this.results = this.investmentResultsService.calculateInvestmentResults(investmentInput);
  }
}
