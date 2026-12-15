import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-recurring',
  imports: [CommonModule, FormsModule],
  templateUrl: './recurring.html',
  styleUrl: './recurring.css',
})
export class Recurring implements OnInit {

  recurring: any[] = [];
  wallets: any[] = [];
  categories: any[] = [];

  showForm = false;
  editing = false;
  selectedRecurring: any;

  data: any = {};

  constructor(
    private apiService: ApiService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.getRecurring();
    this.getWallets();
    this.getCategories();
  }

  getRecurring() {
    this.apiService.selectAll('recurring').subscribe({
      next: (res: any) => {
        this.recurring = res;
        this.cdr.detectChanges();
      },
      error: (err) => console.log(err)
    });
  } 

  getWallets() {
    this.apiService.selectAll('wallets').subscribe({
      next: (res: any) => {
        this.wallets = res;
      },
      error: (err) => console.log(err)
    });
  }

  getCategories() {
    this.apiService.selectAll('categories').subscribe({
      next: (res: any) => {
        this.categories = res;
      },
      error: (err) => console.log(err)
    });
  }

  createRecurring() {
    this.editing = false;
    this.showForm = true;

    this.data = {
      wallet_id: '',
      category_id: '',
      type: 'expense',
      amount: '',
      note: '',
      frequency: 'monthly',
      start_date: '',
      end_date: '',
      next_due_date: '',
      is_active: 1
    };
  }

  editRecurring(item: any) {
    this.editing = true;
    this.selectedRecurring = item;
    this.showForm = true;

    this.data = {
      wallet_id: item.wallet_id,
      category_id: item.category_id,
      type: item.type,
      amount: item.amount,
      note: item.note,
      frequency: item.frequency,
      start_date: item.start_date.substring(0, 10),
      end_date: item.end_date ? item.end_date.substring(0, 10) : '',
      next_due_date: item.next_due_date.substring(0, 10),
      is_active: item.is_active
    };
  }

  typeChanged() {
    this.data.category_id = '';
  }

  save() {

    if (!this.data.wallet_id || !this.data.category_id ||
        !this.data.amount || !this.data.start_date ||
        !this.data.next_due_date) {
      alert('Please fill in all required fields!');
      return;
    }

    if (Number(this.data.amount) <= 0) {
      alert('Amount must be greater than 0!');
      return;
    }

    this.data.amount = Number(this.data.amount);

    if (this.editing) {

      this.apiService.patch('recurring', this.selectedRecurring.id, this.data).subscribe({
        next: () => {
          alert('Recurring transaction updated!');
          this.showForm = false;
          this.getRecurring();
        },
        error: (err) => console.log(err)
      });

    } else {

      this.apiService.insert('recurring', this.data).subscribe({
        next: () => {
          alert('Recurring transaction created!');
          this.showForm = false;
          this.getRecurring();
        },
        error: (err) => console.log(err)
      });

    }
  }

  changeStatus(item: any) {

    let status = 1;

    if (item.is_active == 1) {
      status = 0;
    }

    this.apiService.patch('recurring', item.id + '/status', {
      is_active: status
    }).subscribe({
      next: () => {
        item.is_active = status;
      },
      error: (err) => console.log(err)
    });
  }

  deleteRecurring(item: any) {

    if (confirm('Are you sure you want to delete this recurring transaction?')) {

      this.apiService.delete('recurring', item.id).subscribe({
        next: () => {
          alert('Recurring transaction deleted!');
          this.getRecurring();
        },
        error: (err) => console.log(err)
      });

    }
  }

  getWalletName(id: number) {
    for (let i = 0; i < this.wallets.length; i++) {
      if (this.wallets[i].id == id) {
        return this.wallets[i].name;
      }
    }

    return '';
  }

  getCategoryName(id: number) {
    for (let i = 0; i < this.categories.length; i++) {
      if (this.categories[i].id == id) {
        return this.categories[i].name;
      }
    }

    return '';
  }

  formCategories() {
    let list = [];

    for (let i = 0; i < this.categories.length; i++) {
      if (this.categories[i].type == this.data.type) {
        list.push(this.categories[i]);
      }
    }

    return list;
  }

}
