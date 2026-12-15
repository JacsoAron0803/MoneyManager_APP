import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { User } from '../interfaces/user.interface';

@Injectable({
  providedIn: 'root',
})

export class ApiService {

  constructor(private http: HttpClient){}

  private server:String = environment.apiUrl;
  private tokenName = environment.tokenName;

  tokenHeader(){
    return {
      headers: {
        'Authorization': `Bearer ${sessionStorage.getItem(this.tokenName)}`
      }
    }
  }

  // public 

  login( data: any){
    return this.http.post(`${this.server}/auth/login`, data);
  }

  register(newUser: User) {
  return this.http.post(`${this.server}/auth/register`, {
    username: newUser.name,
    email: newUser.email,
    password: newUser.password,
    confirm: newUser.confirm
  });
}

  // private routes

  selectAll(table: string){
    return this.http.get(`${this.server}/${table}`, this.tokenHeader());
  }

  select(table: string, id: string){
    return this.http.get(`${this.server}/${table}/${id}`, this.tokenHeader());
  }

  insert(table: string, data: any){
    return this.http.post(`${this.server}/${table}`, data, this.tokenHeader());
  }

  update(table: string, id: string, data: any){
    return this.http.put(`${this.server}/${table}/${id}`, data, this.tokenHeader());
  }

  patch(table: string, id: string, data: any){
  return this.http.patch(`${this.server}/${table}/${id}`, data, this.tokenHeader());
}

  delete(table: string, id: string){
    return this.http.delete(`${this.server}/${table}/${id}`, this.tokenHeader());
  }

  deleteAll(table: string){
    return this.http.delete(`${this.server}/${table}`, this.tokenHeader());
  }

}
