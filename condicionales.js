/* 1 Ejercicios con IF (solo IF)*/
// 1. Edad para votar
let edad = 20;
if (edad >= 18) {
  console.log("Puedes votar en las elecciones");
}

// 2. Stock crítico
let stock = 3;
if (stock < 5) {
  console.log("Stock crítico, reabastecer urgente");
}

// 3. Número par
let numero = 8;
if (numero % 2 === 0) {
  console.log(`El número ${numero} es par`);
}

// 4. Contraseña segura
let contraseña = "miClave123";
if (contraseña.length >= 8) {
  console.log("Contraseña segura");
}

// 5. Descuento por compra alta
let totalCompra = 12000;
if (totalCompra > 10000) {
  console.log("¡Felicidades! Obtienes un 10% de descuento");
}

/* 2 Ejercicios con ELSE (IF + ELSE)*/
// 1. Calificación
let nota = 2.8;
if (nota >= 3) {
  console.log("Aprobado");
} else {
  console.log("Reprobado");
}

// 2. Par o impar
let num = 5;
if (num % 2 === 0) {
  console.log("El número es par");
} else {
  console.log("El número es impar");
}

// 3. Control de acceso
let usuarioPremium = false;
if (usuarioPremium) {
  console.log("Acceso concedido");
} else {
  console.log("Acceso denegado");
}

// 4. Precio con membresía
let precio = 100000;
let tieneMembresia = true;
let precioFinal;
if (tieneMembresia) {
  precioFinal = precio - (precio * 0.15);
} else {
  precioFinal = precio;
}
console.log("Precio final: $" + precioFinal);

// 5. Puede conducir
let edadConducir = 19;
let tieneLicencia = true;
if (edadConducir >= 18 && tieneLicencia) {
  console.log("Puede conducir");
} else {
  console.log("No puede conducir");
}

/* 3 Ejercicios con ELSE IF*/
// 1. conversor de calificaciones
let Calificación = 3.7;
if (Calificación >= 4.0 && Calificación <=5.0){
  console.log("A");
} else if (Calificación >=3.5 && Calificación <=3.9){
  console.log ("B");
} else if (Calificación >=3.4 && Calificación <=3.0){
  console.log("C");
} else if (Calificación <=29){
  console.log ("D");
}

// 2.Sistema de descuento
let compra = 60000;
if (compra <1000000) {
  console.log ("Descuento del 0%");
} else if (compra >=1000000 && compra <=5000000){
  console.log ("Descuento del 10%");
} else if (compra <=5000000){
  console.log("descuento del 20%");
}

// 3. Conversor de tallas
let talla = "M";
if (talla === "S") {
  console.log("Talla pequeña (36-38)");
} else if (talla === "M") {
  console.log("Talla mediana (40-42)");
} else if (talla === "L") {
  console.log("Talla grande (44-46)");
} else if (talla === "XL") {
  console.log("Talla extra grande (48-50)");
} else {
  console.log("Talla no válida");
}

// 4. Cálculo del IMC
let peso = 70;     // en kg
let altura = 1.75; // en metros
let imc = peso / (altura * altura);
console.log(`Tu IMC es: ${imc.toFixed(1)}`);

if (imc < 18.5) {
  console.log("Clasificación: Bajo peso");
} else if (imc >= 18.5 && imc <= 24.9) {
  console.log("Clasificación: Peso normal");
} else if (imc >= 25 && imc <= 29.9) {
  console.log("Clasificación: Sobrepeso");
} else if (imc >= 30) {
  console.log("Clasificación: Obesidad");
}



