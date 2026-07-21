import { Component } from '@angular/core';
import { LibroForm } from './libro-form/libro-form';

@Component({
  selector: 'app-root',
  imports: [LibroForm], 
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'registro-libro';
}