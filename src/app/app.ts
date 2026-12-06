import { Component } from '@angular/core';
import { Header } from './header/header';
import { UserInput } from './user-input/user-input';
import { InvestmentResultsService } from './investment-results/InvestmentResultsService';
import { UserInputModel } from './user-input/user-input.model';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  imports: [Header, UserInput],
})
export class App {

  constructor(private investmentResultsService: InvestmentResultsService) {}

  onCalculate(userInput: UserInputModel) {
    console.log(this.investmentResultsService.calculateInvestmentResults(userInput));
  }
}
