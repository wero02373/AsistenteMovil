// app/(tabs)/cerebro.js

export const datosChat = [
  // --- SOCIAL ---
  { 
    id: "saludo", 
    categoria: "general", 
    palabrasClave: ["hola", "inicio", "buenas"], 
    tipo: "social", 
    definicion: "¡Hola! 👋 Base de Datos Maestra Cargada.\n\nHe restaurado las definiciones teóricas completas.\n\nSelecciona una tecnología:\n1. Java ☕\n2. Python 🐍\n3. C++ 🚀\n4. HTML 🌐", 
    pista: "Escribe un lenguaje." 
  },
  { 
    id: "ayuda", 
    categoria: "general", 
    palabrasClave: ["ayuda", "temas", "menu", "lista"], 
    tipo: "social", 
    definicion: "📚 Escribe 'temas' dentro de cualquier lenguaje para ver el índice completo.", 
    pista: "Prueba: 'temas' en Python." 
  },

  // =================================================================================
  // ☕ JAVA (INTRODUCCIÓN COMPLETA + TEMAS)
  // =================================================================================
  { 
    id: "java_intro", 
    categoria: "java", 
    nombre: "Introducción a Java", 
    palabrasClave: ["java", "1"], 
    tipo: "concepto", 
    definicion: "☕ **¿QUÉ ES JAVA?**\n\nJava es un lenguaje de programación de **propósito general, concurrente y orientado a objetos**. Su filosofía principal es \"Write Once, Run Anywhere\" (Escribe una vez, ejecuta en cualquier lugar), gracias a la Máquina Virtual de Java (JVM).\n\n**Características Clave:**\n• **Tipado Estático:** Debes declarar los tipos de datos (int, String) explícitamente.\n• **Gestión de Memoria:** Cuenta con un \"Garbage Collector\" automático.\n• **Usos:** Aplicaciones bancarias, Servidores (Backend), Android nativo y Big Data.", 
    codigos: [
      {titulo: "Hola Mundo", cuerpo: "System.out.println(\"Hola\");", explicacion: "🔍 DESGLOSE DETALLADO:\n• System: Clase del sistema.\n• out: Flujo de salida.\n• println: Imprime y salta línea."},
      {titulo: "Estructura Main", cuerpo: "public static void main(String[] a)", explicacion: "🔍 DESGLOSE DETALLADO:\n• public: Accesible globalmente.\n• static: No requiere instanciar la clase.\n• void: No retorna valor."}
    ] 
  },
  { id: "j_int", categoria: "java", nombre: "int (Entero)", palabrasClave: ["int"], tipo: "tecnico", definicion: "Entero de 32 bits.", codigos: [{titulo: "Declaración", cuerpo: "int edad = 25;", explicacion: "🔍 DESGLOSE DETALLADO:\n• int: Reserva 32 bits.\n• =: Asignación."}, {titulo: "Suma", cuerpo: "int x = 10 + 5;", explicacion: "🔍 DESGLOSE DETALLADO:\n• Operación aritmética básica."}] },
  { id: "j_if", categoria: "java", nombre: "if / else", palabrasClave: ["if", "else"], tipo: "tecnico", definicion: "Condicional.", codigos: [{titulo: "Si", cuerpo: "if(x > 0) { }", explicacion: "🔍 DESGLOSE DETALLADO:\n• Evalúa condición booleana."}, {titulo: "Si no", cuerpo: "else { }", explicacion: "🔍 DESGLOSE DETALLADO:\n• Ejecuta si el if falla."}] },
  { id: "j_switch", categoria: "java", nombre: "switch", palabrasClave: ["switch", "case"], tipo: "tecnico", definicion: "Selector.", codigos: [{titulo: "Evaluar", cuerpo: "switch(op) { }", explicacion: "🔍 DESGLOSE DETALLADO:\n• Control de flujo múltiple."}, {titulo: "Caso", cuerpo: "case 1: break;", explicacion: "🔍 DESGLOSE DETALLADO:\n• break evita seguir ejecutando."}] },
  { id: "j_for", categoria: "java", nombre: "for", palabrasClave: ["for"], tipo: "tecnico", definicion: "Bucle For.", codigos: [{titulo: "Contador", cuerpo: "for(int i=0; i<10; i++)", explicacion: "🔍 DESGLOSE DETALLADO:\n• Iteración definida."}, {titulo: "Foreach", cuerpo: "for(String s : lista)", explicacion: "🔍 DESGLOSE DETALLADO:\n• Recorre colección."}] },
  { id: "j_class", categoria: "java", nombre: "class", palabrasClave: ["class"], tipo: "tecnico", definicion: "Clase.", codigos: [{titulo: "Definición", cuerpo: "class Persona { }", explicacion: "🔍 DESGLOSE DETALLADO:\n• Plantilla de objeto."}, {titulo: "Pública", cuerpo: "public class Main { }", explicacion: "🔍 DESGLOSE DETALLADO:\n• Visible por todos."}] },
  { id: "j_new", categoria: "java", nombre: "new", palabrasClave: ["new"], tipo: "tecnico", definicion: "Instanciar.", codigos: [{titulo: "Objeto", cuerpo: "new Persona();", explicacion: "🔍 DESGLOSE DETALLADO:\n• Reserva memoria."}, {titulo: "Array", cuerpo: "new int[10];", explicacion: "🔍 DESGLOSE DETALLADO:\n• Crea arreglo vacío."}] },

  // =================================================================================
  // 🐍 PYTHON (INTRODUCCIÓN COMPLETA + TEMAS)
  // =================================================================================
  { 
    id: "py_intro", 
    categoria: "python", 
    nombre: "Introducción a Python", 
    palabrasClave: ["python", "2"], 
    tipo: "concepto", 
    definicion: "🐍 **¿QUÉ ES PYTHON?**\n\nPython es un lenguaje de **alto nivel, interpretado y multiparadigma**. Es conocido por su sintaxis extremadamente limpia y legible (casi como leer inglés). No requiere compilación previa, lo que lo hace ideal para prototipado rápido.\n\n**Características Clave:**\n• **Tipado Dinámico:** Las variables toman el tipo del valor asignado automáticamente (Duck Typing).\n• **Indentación:** Usa espacios/tabulaciones para definir bloques de código (obligatorio).\n• **Usos:** Inteligencia Artificial (PyTorch/TensorFlow), Ciencia de Datos, Scripts de Automatización y Backend Web (Django).", 
    codigos: [
      {titulo: "Hola Mundo", cuerpo: "print('Hola Python')", explicacion: "🔍 DESGLOSE DETALLADO:\n• print: Función nativa de salida.\n• Comillas: Pueden ser simples o dobles.\n• Sin punto y coma: Python usa saltos de línea."},
      {titulo: "Variables", cuerpo: "nombre = 'Ana'\nedad = 25", explicacion: "🔍 DESGLOSE DETALLADO:\n• Tipado Dinámico: No declaras el tipo.\n• Python deduce que 'nombre' es texto y 'edad' entero."}
    ] 
  },
  { 
    id: "py_def", categoria: "python", nombre: "def (Función)", palabrasClave: ["def", "return"], tipo: "tecnico", definicion: "Definición de funciones.", 
    codigos: [
      {titulo: "Función Simple", cuerpo: "def saludar():\n  print('Hola')", explicacion: "🔍 DESGLOSE DETALLADO:\n• def: Define la función.\n• (): Argumentos vacíos.\n• : (Dos puntos): Inicia bloque."},
      {titulo: "Con Retorno", cuerpo: "def suma(a, b):\n  return a + b", explicacion: "🔍 DESGLOSE DETALLADO:\n• a, b: Parámetros de entrada.\n• return: Entrega el resultado y sale."}
    ] 
  },
  { 
    id: "py_if", categoria: "python", nombre: "if / elif / else", palabrasClave: ["if", "elif", "else"], tipo: "tecnico", definicion: "Control de flujo condicional.", 
    codigos: [
      {titulo: "Condición Básica", cuerpo: "if x > 0:\n  print('Positivo')", explicacion: "🔍 DESGLOSE DETALLADO:\n• if: Evalúa expresión.\n• Indentación: Obligatoria para el código interno."},
      {titulo: "Múltiples Casos", cuerpo: "if x == 0:\n  pass\nelif x < 0:\n  pass", explicacion: "🔍 DESGLOSE DETALLADO:\n• elif: 'Else If' abreviado.\n• pass: Marcador de posición (no hace nada)."}
    ] 
  },
  { 
    id: "py_for", categoria: "python", nombre: "for (Bucle)", palabrasClave: ["for", "in"], tipo: "tecnico", definicion: "Bucle de iteración.", 
    codigos: [
      {titulo: "Rango Numérico", cuerpo: "for i in range(5):\n  print(i)", explicacion: "🔍 DESGLOSE DETALLADO:\n• range(5): Crea secuencia 0,1,2,3,4.\n• i: Variable temporal."},
      {titulo: "Iterar Lista", cuerpo: "for fruta in frutas:\n  print(fruta)", explicacion: "🔍 DESGLOSE DETALLADO:\n• in: Recorre cada elemento.\n• No usa índices manuales."}
    ] 
  },
  { 
    id: "py_list", categoria: "python", nombre: "list (Listas)", palabrasClave: ["list", "append"], tipo: "tecnico", definicion: "Colección ordenada.", 
    codigos: [
      {titulo: "Creación", cuerpo: "numeros = [1, 2, 3]", explicacion: "🔍 DESGLOSE DETALLADO:\n• [ ]: Define lista.\n• Mutable: Se puede cambiar."},
      {titulo: "Agregar", cuerpo: "numeros.append(4)", explicacion: "🔍 DESGLOSE DETALLADO:\n• .append(): Añade al final.\n• Modifica la lista original."}
    ] 
  },
  { 
    id: "py_match", categoria: "python", nombre: "match (Switch)", palabrasClave: ["match", "case"], tipo: "tecnico", definicion: "Coincidencia de patrones (3.10+).", 
    codigos: [
      {titulo: "Por Valor", cuerpo: "match status:\n case 200: print('OK')", explicacion: "🔍 DESGLOSE DETALLADO:\n• match: Switch moderno.\n• status: Variable a evaluar."},
      {titulo: "Por Defecto", cuerpo: "match x:\n case _: print('Otro')", explicacion: "🔍 DESGLOSE DETALLADO:\n• case _: Captura todo (Default)."}
    ] 
  },
  { 
    id: "py_class", categoria: "python", nombre: "class (Clases)", palabrasClave: ["class", "self"], tipo: "tecnico", definicion: "Programación Orientada a Objetos.", 
    codigos: [
      {titulo: "Definición", cuerpo: "class Persona:\n  nombre = 'Juan'", explicacion: "🔍 DESGLOSE DETALLADO:\n• class: Define objeto.\n• Atributos: Variables internas."},
      {titulo: "Método", cuerpo: "def hablar(self):\n  print('Hola')", explicacion: "🔍 DESGLOSE DETALLADO:\n• self: Referencia al propio objeto.\n• Obligatorio en métodos."}
    ] 
  },
  { 
    id: "py_async", categoria: "python", nombre: "async / await", palabrasClave: ["async", "await"], tipo: "tecnico", definicion: "Código asíncrono.", 
    codigos: [
      {titulo: "Definir Corutina", cuerpo: "async def fetch():\n  return 'Data'", explicacion: "🔍 DESGLOSE DETALLADO:\n• async: Función no bloqueante.\n• Retorna corutina."},
      {titulo: "Esperar", cuerpo: "await fetch()", explicacion: "🔍 DESGLOSE DETALLADO:\n• await: Pausa hasta terminar.\n• Libera el hilo principal."}
    ] 
  },

  // =================================================================================
  // 🚀 C++ (INTRODUCCIÓN COMPLETA + TEMAS)
  // =================================================================================
  { 
    id: "cpp_intro", 
    categoria: "cpp", 
    nombre: "Introducción a C++", 
    palabrasClave: ["cpp", "c++", "3"], 
    tipo: "concepto", 
    definicion: "🚀 **¿QUÉ ES C++?**\n\nC++ es un lenguaje compilado de **alto rendimiento y propósito general**. Es la evolución directa del lenguaje C, añadiendo orientación a objetos. Te da control total sobre el hardware, especialmente la memoria (RAM), lo que lo hace inigualable en velocidad.\n\n**Características Clave:**\n• **Gestión Manual de Memoria:** Usas punteros y referencias para optimizar al máximo.\n• **Compilado:** Se traduce a código máquina (binario) directamente.\n• **Usos:** Motores de videojuegos (Unreal Engine), Sistemas Operativos, Drivers y Sistemas Financieros de alta frecuencia.", 
    codigos: [
      {titulo: "Estructura Main", cuerpo: "int main() {\n  return 0;\n}", explicacion: "🔍 DESGLOSE DETALLADO:\n• main: Punto de entrada.\n• return 0: Éxito al SO."},
      {titulo: "Salida Consola", cuerpo: "std::cout << \"Hola\";", explicacion: "🔍 DESGLOSE DETALLADO:\n• cout: Console Out.\n• <<: Operador de inserción para enviar datos a la pantalla."}
    ] 
  },
  { 
    id: "cpp_types", categoria: "cpp", nombre: "int / char / bool", palabrasClave: ["int", "char", "float", "bool"], tipo: "tecnico", definicion: "Tipos fundamentales.", 
    codigos: [
      {titulo: "Entero", cuerpo: "int x = 10;", explicacion: "🔍 DESGLOSE DETALLADO:\n• int: Entero estándar.\n• 4 bytes usualmente."},
      {titulo: "Booleano", cuerpo: "bool flag = true;", explicacion: "🔍 DESGLOSE DETALLADO:\n• bool: Lógico.\n• Ocupa 1 byte (true/false)."}
    ] 
  },
  { 
    id: "cpp_ptr", categoria: "cpp", nombre: "Punteros", palabrasClave: ["new", "delete", "nullptr"], tipo: "tecnico", definicion: "Gestión de memoria manual.", 
    codigos: [
      {titulo: "Referencia", cuerpo: "int x = 5;\nint* p = &x;", explicacion: "🔍 DESGLOSE DETALLADO:\n• *: Declara puntero.\n• &: Obtiene dirección de memoria."},
      {titulo: "Heap", cuerpo: "int* p = new int;\ndelete p;", explicacion: "🔍 DESGLOSE DETALLADO:\n• new: Memoria dinámica.\n• delete: Liberación obligatoria."}
    ] 
  },
  { 
    id: "cpp_if", categoria: "cpp", nombre: "if / else", palabrasClave: ["if", "else"], tipo: "tecnico", definicion: "Control condicional.", 
    codigos: [
      {titulo: "Condición", cuerpo: "if (x > 0) {\n  ok();\n}", explicacion: "🔍 DESGLOSE DETALLADO:\n• Paréntesis obligatorios.\n• 0 es false, resto true."},
      {titulo: "Alternativa", cuerpo: "else {\n  error();\n}", explicacion: "🔍 DESGLOSE DETALLADO:\n• Camino alternativo."}
    ] 
  },
  { 
    id: "cpp_loop", categoria: "cpp", nombre: "for / while", palabrasClave: ["for", "while"], tipo: "tecnico", definicion: "Bucles.", 
    codigos: [
      {titulo: "For Clásico", cuerpo: "for(int i=0; i<5; i++)", explicacion: "🔍 DESGLOSE DETALLADO:\n• Inicio, Condición, Paso.\n• Muy rápido."},
      {titulo: "Range-Based", cuerpo: "for(auto x : lista)", explicacion: "🔍 DESGLOSE DETALLADO:\n• (C++11) Itera colección.\n• auto deduce tipo."}
    ] 
  },
  { 
    id: "cpp_class", categoria: "cpp", nombre: "class / struct", palabrasClave: ["class", "struct"], tipo: "tecnico", definicion: "Objetos.", 
    codigos: [
      {titulo: "Clase Privada", cuerpo: "class Caja {\n  int x;\n};", explicacion: "🔍 DESGLOSE DETALLADO:\n• class: Default private.\n• Encapsulamiento fuerte."},
      {titulo: "Struct Público", cuerpo: "struct Datos {\n  int x;\n};", explicacion: "🔍 DESGLOSE DETALLADO:\n• struct: Default public.\n• Para datos simples."}
    ] 
  },
  { 
    id: "cpp_template", categoria: "cpp", nombre: "template", palabrasClave: ["template", "typename"], tipo: "tecnico", definicion: "Genéricos.", 
    codigos: [
      {titulo: "Función", cuerpo: "template <typename T>\nT suma(T a, T b)", explicacion: "🔍 DESGLOSE DETALLADO:\n• template: Plantilla.\n• T: Tipo comodín (int, float...)."},
      {titulo: "Clase", cuerpo: "template <class T>\nclass Caja { T item; };", explicacion: "🔍 DESGLOSE DETALLADO:\n• Contenedor flexible.\n• Reutilización de código."}
    ] 
  },

  // =================================================================================
  // 🌐 HTML (INTRODUCCIÓN COMPLETA + TEMAS)
  // =================================================================================
  { 
    id: "html_intro", 
    categoria: "html", 
    nombre: "Introducción a HTML", 
    palabrasClave: ["html", "4"], 
    tipo: "concepto", 
    definicion: "🌐 **¿QUÉ ES HTML?**\n\nHTML (HyperText Markup Language) **NO es un lenguaje de programación**, sino un lenguaje de **marcado**. Es el esqueleto de cualquier página web. Define la estructura y el significado del contenido (qué es un título, qué es un párrafo, qué es una imagen).\n\n**Características Clave:**\n• **Etiquetas:** Usa `<etiqueta>` para envolver elementos.\n• **Semántica:** Las etiquetas modernas (`<nav>`, `<article>`) explican a Google de qué trata tu página.\n• **DOM:** Crea el árbol de elementos que el navegador dibuja.", 
    codigos: [
      {titulo: "Documento", cuerpo: "<!DOCTYPE html>", explicacion: "🔍 DESGLOSE DETALLADO:\n• Define estándar HTML5.\n• Primera línea obligatoria."},
      {titulo: "Raíz", cuerpo: "<html lang='es'>...</html>", explicacion: "🔍 DESGLOSE DETALLADO:\n• Envuelve todo.\n• lang: Idioma para buscadores."}
    ] 
  },
  { 
    id: "h_div", categoria: "html", nombre: "div / span", palabrasClave: ["div", "span"], tipo: "tecnico", definicion: "Contenedores.", 
    codigos: [
      {titulo: "Div (Bloque)", cuerpo: "<div>\n  Texto\n</div>", explicacion: "🔍 DESGLOSE DETALLADO:\n• Elemento de bloque.\n• Salto de línea auto.\n• Estructura principal."},
      {titulo: "Span (Línea)", cuerpo: "<span>Texto</span>", explicacion: "🔍 DESGLOSE DETALLADO:\n• Elemento en línea.\n• Sin salto.\n• Para estilos finos."}
    ] 
  },
  { 
    id: "h_img", categoria: "html", nombre: "img (Imagen)", palabrasClave: ["img"], tipo: "tecnico", definicion: "Imágenes.", 
    codigos: [
      {titulo: "Local", cuerpo: "<img src='logo.png'>", explicacion: "🔍 DESGLOSE DETALLADO:\n• src: Ruta archivo.\n• Cierre automático."},
      {titulo: "Accesible", cuerpo: "<img alt='Descripción'>", explicacion: "🔍 DESGLOSE DETALLADO:\n• alt: Texto para ciegos.\n• Obligatorio SEO."}
    ] 
  },
  { 
    id: "h_link", categoria: "html", nombre: "a (Enlace)", palabrasClave: ["a"], tipo: "tecnico", definicion: "Hipervínculos.", 
    codigos: [
      {titulo: "Interno", cuerpo: "<a href='pag2.html'>Ir</a>", explicacion: "🔍 DESGLOSE DETALLADO:\n• href: Destino.\n• Navegación sitio."},
      {titulo: "Externo", cuerpo: "<a target='_blank'>", explicacion: "🔍 DESGLOSE DETALLADO:\n• Abre nueva pestaña.\n• Mantiene tu web abierta."}
    ] 
  },
  { 
    id: "h_input", categoria: "html", nombre: "input (Entrada)", palabrasClave: ["input"], tipo: "tecnico", definicion: "Entradas.", 
    codigos: [
      {titulo: "Texto", cuerpo: "<input type='text'>", explicacion: "🔍 DESGLOSE DETALLADO:\n• Caja básica.\n• Unilínea."},
      {titulo: "Password", cuerpo: "<input type='password'>", explicacion: "🔍 DESGLOSE DETALLADO:\n• Oculta caracteres.\n• Seguridad visual."}
    ] 
  },
  { 
    id: "h_form", categoria: "html", nombre: "form (Formulario)", palabrasClave: ["form"], tipo: "tecnico", definicion: "Formulario.", 
    codigos: [
      {titulo: "Estructura", cuerpo: "<form action='/send'>", explicacion: "🔍 DESGLOSE DETALLADO:\n• action: URL destino.\n• Agrupa inputs."},
      {titulo: "Botón", cuerpo: "<button type='submit'>", explicacion: "🔍 DESGLOSE DETALLADO:\n• Envía el form.\n• Dispara evento."}
    ] 
  },
  { 
    id: "h_list", categoria: "html", nombre: "ul / ol / li", palabrasClave: ["ul", "ol", "li"], tipo: "tecnico", definicion: "Listas.", 
    codigos: [
      {titulo: "Puntos", cuerpo: "<ul><li>Item</li></ul>", explicacion: "🔍 DESGLOSE DETALLADO:\n• Unordered List.\n• Viñetas."},
      {titulo: "Números", cuerpo: "<ol><li>Item</li></ol>", explicacion: "🔍 DESGLOSE DETALLADO:\n• Ordered List.\n• Secuencia 1, 2, 3."}
    ] 
  },
  { 
    id: "h_color", categoria: "html", nombre: "Colores", palabrasClave: ["color", "style"], tipo: "tecnico", definicion: "Estilos.", 
    codigos: [
      {titulo: "Nombre", cuerpo: "style='color:red'", explicacion: "🔍 DESGLOSE DETALLADO:\n• 140 nombres estándar.\n• Fácil lectura."},
      {titulo: "Hex", cuerpo: "style='color:#F00'", explicacion: "🔍 DESGLOSE DETALLADO:\n• Código RGB.\n• Precisión total."}
    ] 
  }
];