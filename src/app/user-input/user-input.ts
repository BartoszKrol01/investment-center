import { Component, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UserInputModel } from './user-input.model';

@Component({
  imports: [FormsModule],
  selector: 'app-user-input',
  styleUrl: './user-input.css',
  templateUrl: './user-input.html',
})
export class UserInput {
  enteredInitialInvestment = signal('10000');
  enteredAnnualInvestment = signal('200');
  enteredExpectedReturn = signal('5');
  enteredDuration = signal('10');
  calculate = output<UserInputModel>()

  onSubmit() {
    this.calculate.emit({
      initialInvestment: +this.enteredInitialInvestment(),
      annualInvestment: +this.enteredAnnualInvestment(),
      expectedReturn: +this.enteredExpectedReturn(),
      duration: +this.enteredDuration()
    })
  }
}
