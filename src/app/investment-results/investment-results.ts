import { Component, input } from '@angular/core';
import { InvestmentResultModel } from './investment-results.model';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-investment-results',
  templateUrl: './investment-results.html',
  styleUrls: ['./investment-results.css'],
  imports: [CurrencyPipe],
})
export class InvestmentResultsComponent {
  results = input<InvestmentResultModel[]>();
}
