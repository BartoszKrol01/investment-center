import { Component } from '@angular/core';
import { Header } from './header/header';
import { InvestmentInput } from './investment-input/investment-input';
import { InvestmentResultsService } from './investment-results/InvestmentResultsService';
import { InvestmentInputModel } from './investment-input/investment-input.model';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  imports: [Header, InvestmentInput],
})
export class App {

  constructor(private investmentResultsService: InvestmentResultsService) {}

  onCalculate(investmentInput: InvestmentInputModel) {
    console.log(this.investmentResultsService.calculateInvestmentResults(investmentInput));
  }
}
