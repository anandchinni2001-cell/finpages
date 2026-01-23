import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Home } from "./components/home/home";
import { Footer } from './components/footer/footer';

@Component({
  selector: 'app-root',
    standalone: true,
  imports: [RouterOutlet, Home,Footer],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('finpages');
}
