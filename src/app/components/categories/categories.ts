import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-categories',
  imports: [CommonModule, FormsModule],
  templateUrl: './categories.html',
  styleUrl: './categories.css',
})
export class Categories implements OnInit {

  categories: any[] = [];

  showForm = false;

  data: any = {
    name: '',
    type: 'expense',
    color: '#000000',
    icon: 'bi-tag'
  };

  constructor(
    private apiService: ApiService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.getCategories();
  }

  getCategories() {
    this.apiService.selectAll('categories').subscribe({
      next: (res: any) => {
        this.categories = res;
        this.cdr.detectChanges();
      },
      error: (err) => console.log(err)
    });
  }

  addCategory() {
    this.showForm = true;

    this.data = {
      name: '',
      type: 'expense',
      color: '#000000',
      icon: 'bi-tag'
    };
  }

  save() {
    if (this.data.name === '') {
      alert('Name is required!');
      return;
    }

    this.apiService.insert('categories', this.data).subscribe({
      next: () => {
        alert('Category created!');
        this.showForm = false;
        this.getCategories();
      },
      error: (err) => console.log(err)
    });
  }

  deleteCategory(id: string) {
    if (confirm('Are you sure you want to delete this category?')) {
      this.apiService.delete('categories', id).subscribe({
        next: () => {
          alert('Category deleted!');
          this.getCategories();
        },
        error: (err) => console.log(err)
      });
    }
  }

}
