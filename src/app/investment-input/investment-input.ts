import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InvestmentService } from '../investment-results/investment.service';

@Component({
  imports: [FormsModule],
  selector: 'app-investment-input',
  styleUrl: './investment-input.css',
  templateUrl: './investment-input.html',
})
export class InvestmentInput {
  enteredInitialInvestment = signal('10000');
  enteredAnnualInvestment = signal('200');
  enteredExpectedReturn = signal('5');
  enteredDuration = signal('10');

  constructor(private investmentService: InvestmentService) {}

  onSubmit() {
    this.investmentService.calculateInvestmentResults({
      initialInvestment: +this.enteredInitialInvestment(),
      annualInvestment: +this.enteredAnnualInvestment(),
      expectedReturn: +this.enteredExpectedReturn(),
      duration: +this.enteredDuration(),
    });
    this.enteredInitialInvestment.set('10000');
    this.enteredAnnualInvestment.set('200');
    this.enteredExpectedReturn.set('5');
    this.enteredDuration.set('10');
  }
}
