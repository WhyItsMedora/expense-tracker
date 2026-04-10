import { Component, inject } from '@angular/core';
import { ExpenseService } from '../expense-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-expense-list',
  imports: [CommonModule],
  templateUrl: './expense-list.html',
  styleUrl: './expense-list.css',
})
export class ExpenseList {
  private expenseService = inject(ExpenseService);

  expenses = this.expenseService.expenses;

  deleteExpense(id: string) {
    this.expenseService.deleteExpense(id);
  }
}
