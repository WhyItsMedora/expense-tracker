import { Component, inject, computed } from '@angular/core';
import { ExpenseService } from '../expense-service';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  imports: [CurrencyPipe],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  private expenseService = inject(ExpenseService);

  expenses = this.expenseService.expenses;

  totalExpenses = this.expenseService.totalExpense;
  numberOfExpenses = this.expenseService.transactionCount;
  highestExpense = this.expenseService.highestExpense;
  averageExpense = this.expenseService.averageExpense;
}
