import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './components/navbar/navbar';
import { Header } from './components/header/header';
import { Footer } from './components/footer/footer';
import { Message } from './components/message/message';
import { Sidebar } from './components/sidebar/sidebar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar,Sidebar, Header, Footer, Message],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('MoneyManager APP');
  cmpny:string = "Bajai SZC Türr István Technikum";
  athr:string = "Tóth Kornél - Jacsó Áron";
}
