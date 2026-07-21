import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common'; // 👈 AGREGAR

@Component({
  selector: 'app-libro-form',
  imports: [FormsModule, CommonModule], // 👈 AGREGAR CommonModule aquí
  templateUrl: './libro-form.html',
  styleUrl: './libro-form.css'
})
export class LibroForm {

  libro = {
    titulo: '',
    autor: '',
    anioPublicacion: ''
  };

  registrarLibro() {
    console.log('Libro registrado:', this.libro);
  }
}