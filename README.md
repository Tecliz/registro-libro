#  Registro de Libro - Angular

Actividad práctica de Angular: formulario de registro de libros implementado con **Template-Driven Forms**.

##  Descripción

Una biblioteca desea desarrollar un formulario para registrar nuevos libros en su catálogo. Este proyecto implementa dicho formulario utilizando el enfoque **Template-Driven Forms** de Angular.

##  Funcionalidades

- Formulario con los campos: **Título**, **Autor** y **Año de publicación**.
- Validación de campos obligatorios (`required`).
- Mensajes de error que aparecen solo cuando el usuario interactúa con el campo (`touched`).
- Botón **Registrar** deshabilitado mientras el formulario sea inválido.
- Al enviar el formulario, los datos se muestran en la consola del navegador.

##  Tecnologías utilizadas

- [Angular](https://angular.dev/)
- TypeScript
- Template-Driven Forms (`FormsModule`)

##  Instalación y ejecución

1. Clonar el repositorio:
```bash
   git clone <URL-del-repositorio>
```

2. Ingresar a la carpeta del proyecto:
```bash
   cd registro-libro
```

3. Instalar las dependencias:
```bash
   npm install
```

4. Ejecutar el servidor de desarrollo:
```bash
   ng serve
```

5. Abrir el navegador en:
http://localhost:4200

##  Estructura del proyecto

registro-libro/
└── src/
└── app/
├── app.ts # Componente raíz
├── app.html # Muestra el componente del formulario
└── libro-form/
├── libro-form.ts # Lógica: objeto libro y función registrarLibro()
└── libro-form.html # Formulario con validaciones
##  Cómo probar

1. Dejar un campo vacío y  clic fuera de él - debe aparecer un mensaje de error.
2. Completamos los 3 campos - el botón "Registrar" se habilita.
3. Clic en "Registrar" - abre la consola del navegador (F12) para ver el objeto `libro` registrado.


