import { Component, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InvestmentInputModel } from './investment-input.model';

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
  calculate = output<InvestmentInputModel>()

  onSubmit() {
    this.calculate.emit({
      initialInvestment: +this.enteredInitialInvestment(),
      annualInvestment: +this.enteredAnnualInvestment(),
      expectedReturn: +this.enteredExpectedReturn(),
      duration: +this.enteredDuration()
    })
  }
}
