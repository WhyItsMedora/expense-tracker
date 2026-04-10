import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ExpenseService } from '../expense-service';
import { ExpenseCategory } from '../expense';

@Component({
  selector: 'app-add-expense',
  imports: [FormsModule],
  templateUrl: './add-expense.html',
  styleUrl: './add-expense.css',
})
export class AddExpense {
  private expenseService = inject(ExpenseService);
  private router = inject(Router);

  title = '';
  amount = 0;
  category: ExpenseCategory | '' = '';

  categories = this.expenseService.categories;

  addExpense() {
    if (!this.title || !this.amount || !this.category) return;

    const newExpense = {
      id: Date.now() + '-' + Math.floor(Math.random() * 1000),
      title: this.title,
      amount: this.amount,
      category: this.category as ExpenseCategory
    };

    this.expenseService.addExpense(newExpense);

    // Reset form
    this.title = '';
    this.amount = 0;
    this.category = '';

     this.router.navigate(['/add']);
  }
}
