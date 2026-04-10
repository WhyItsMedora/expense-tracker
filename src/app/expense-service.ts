import { Injectable, signal, computed } from '@angular/core';
import { Expense, ExpenseCategory } from './expense';


@Injectable({
  providedIn: 'root',
})
export class ExpenseService {

  expenses = signal<Expense[]>([]);

  categories = signal<ExpenseCategory[]>([
    "Work", "Personal", "Grocery", "Utilities", "Shopping", "Travel", "Food"
  ]);

  totalExpense = computed(() =>
    this.expenses().reduce((sum, e) => sum + e.amount, 0)
  );

  highestExpense = computed(() => {
    const list = this.expenses();
    if (list.length === 0) return null;
    return list.reduce((max, e) => e.amount > max.amount ? e : max);
  });

  averageExpense = computed(() => {
    const list = this.expenses();
    return list.length === 0 ? 0 : this.totalExpense() / list.length;
  });
 
  transactionCount = computed(() =>
    this.expenses().length
  );

  addExpense(expense: Expense) {
    this.expenses.update(list => [...list, expense]);
  }

  deleteExpense(id: string) {
    this.expenses.update(list => list.filter(e => e.id !== id));
  }

  updateExpense(updated: Expense) {
    this.expenses.update(list =>
      list.map(e => e.id === updated.id ? updated : e)
    );
  }

  getExpenseById(id: string) {
    return this.expenses().find(e => e.id === id);
  }
}
