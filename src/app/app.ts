import { Component, signal } from '@angular/core';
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
  results = signal<InvestmentResultModel[] | undefined>(undefined);

  constructor(private investmentResultsService: InvestmentResultsService) {}

  onCalculate(investmentInput: InvestmentInputModel) {
    this.results.set(this.investmentResultsService.calculateInvestmentResults(investmentInput));
  }
}
