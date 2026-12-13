import { Component } from '@angular/core';
import { Header } from './header/header';
import { InvestmentInput } from './investment-input/investment-input';
import { InvestmentResultsComponent } from './investment-results/investment-results';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  imports: [Header, InvestmentInput, InvestmentResultsComponent],
})
export class App {}
