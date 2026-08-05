# PassForge - Secure Password Generator

![PassForge](assets/img/passforge.png)

## PassForge

PassForge es una aplicación web ligera desarrollada en HTML, CSS y JavaScript que permite generar contraseñas seguras de forma completamente local. Todas las operaciones de generación y análisis se realizan en el navegador del usuario, garantizando privacidad total. La única conexión externa es la descarga automática de una lista pública de contraseñas comunes para mejorar la detección de contraseñas comprometidas.

## Características 🌟

### Generación Segura de Contraseñas

- Generación criptográficamente segura utilizando las APIs nativas del navegador.
- Contraseñas aleatorias y robustas para proteger cuentas y servicios.

### Configuración Personalizable

- Longitud ajustable entre 8 y 64 caracteres.
- Inclusión opcional de:
  - Letras mayúsculas (A-Z)
  - Letras minúsculas (a-z)
  - Números (0-9)
  - Símbolos especiales

### Análisis de Fortaleza

- Cálculo de entropía en bits.
- Evaluación visual del nivel de seguridad.
- Indicador de fortaleza de la contraseña.

### Verificación de Contraseñas Existentes

- Análisis de contraseñas ya creadas.
- Comprobación de longitud y complejidad.
- Detección de patrones débiles.
- Verificación frente a la lista SecLists 10k-most-common (se actualiza automáticamente desde GitHub, con fallback local).

### Privacidad

- Procesamiento local en el navegador del usuario.
- Descarga puntual de la lista de contraseñas comunes desde GitHub (SecLists). No se envían contraseñas ni datos del usuario.
- Sin bases de datos propias.
- Sin recopilación de datos.
- Sin envío de información personal a terceros.

## Tecnologías Utilizadas ⚙️

- HTML5
- CSS3
- JavaScript (Vanilla JS)
- Web Crypto API

## Estructura del Proyecto 📁

```text
PassForge/
│
├── index.html
│
├── assets/
│   ├── css/
│   │   └── style.css
│   │
│   ├── js/
│   │   └── main.js
│   │
│   └── img/
│       └── favicon.ico
│
└── README.md
```

## Instalación y Uso 🛠️

### Clonar el repositorio

```bash
git clone https://github.com/Esguvi/passforge.git
```

### Acceder al directorio

```bash
cd passforge
```

### Ejecutar

Simplemente abre el archivo:

```text
index.html
```

en cualquier navegador moderno.
También puedes utilizar un servidor local:

```bash
python -m http.server 8000
```

y acceder a:

```text
http://localhost:8000
```

## Cómo utilizar 🖥️

### Generar una contraseña

1. Selecciona la longitud deseada.
2. Activa o desactiva los tipos de caracteres.
3. Haz clic en **[ Generar Contraseña ]**.
4. Copia la contraseña generada utilizando el botón **[ Copiar ]**.

### Analizar una contraseña

1. Introduce una contraseña existente en el apartado de análisis.
2. Haz clic en **[ Analizar ]**.
3. Consulta:
   - Entropía
   - Fortaleza
   - Longitud
   - Composición
   - Estado en listas negras

## Seguridad 🔒

PassForge ha sido diseñado siguiendo principios de privacidad y seguridad:

- No almacena contraseñas.
- La única conexión externa es la descarga de la lista pública de contraseñas comunes desde GitHub (SecLists). No se transmiten contraseñas ni datos del usuario a ningún servidor.
- Si la descarga falla, la aplicación funciona con una lista local integrada.
- Utiliza generación aleatoria segura del navegador.
- El análisis se realiza localmente en el dispositivo del usuario.

## Objetivo del Proyecto 🎯

PassForge nace con el objetivo de ofrecer una herramienta sencilla, rápida y privada para la creación y evaluación de contraseñas seguras, permitiendo a cualquier usuario mejorar la protección de sus cuentas digitales sin depender de servicios externos.

## Contribuciones 💡

Las contribuciones son bienvenidas.

1. Haz un Fork del repositorio.
2. Crea una rama para tu mejora:

```bash
git checkout -b feature/nueva-funcionalidad
```

3. Realiza tus cambios y guarda un commit:

```bash
git commit -m "Añadida nueva funcionalidad"
```

4. Haz push de la rama:

```bash
git push origin feature/nueva-funcionalidad
```

5. Abre un Pull Request.

## Licencia 📜

Este proyecto está bajo la licencia MIT. Consulta el archivo LICENSE para más información.

## Contacto 📨

**Desarrollado por ESGUVI**

- Email: [esguvioficial@gmail.com](mailto:esguvioficial@gmail.com)
- GitHub: https://github.com/Esguvi
- Portfolio: https://esguvi.com
- LinkedIn: [Víctor Escaso Gutiérrez](https://es.linkedin.com/in/victor-escaso-gutierrez)

---

PassForge · Generador seguro de contraseñas · 100% local · sin servidor
