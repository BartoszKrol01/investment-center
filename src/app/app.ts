import { Component, signal } from '@angular/core';
import { Header } from './header/header';
import { InvestmentInput } from './investment-input/investment-input';
import { InvestmentService } from './investment-results/investment.service';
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

  constructor(private investmentService: InvestmentService) {}

  onCalculate(investmentInput: InvestmentInputModel) {
    this.results.set(this.investmentService.calculateInvestmentResults(investmentInput));
  }
}
