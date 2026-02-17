// Variables útiles
var precio_base = 2000;

// Valores de los recargos
var edad_18 = 0.1; // 10%
var edad_25 = 0.2; // 20%
var edad_50 = 0.3; // 30%

var casado_18 = 0.1; // 10%
var casado_25 = 0.2; // 20%
var casado_50 = 0.3; // 30%

var hijos_recargo = 0.2; // 20%

// Recargo y Precio final
var recargo = 0;
var recargo_total = 0;
var precio_final = 0;

// Mensajes de alerta para ingresar datos
var nombre = prompt("Ingrese su nombre, por favor");
var edad = prompt("¿Cuántos años tiene? Ingrese solamente números");

var casado = prompt("¿Está casado actualmente? (SI/NO)");
var edad_conyuge;
var edad_conyuge_numero = 0;

if ("SI" == casado.toUpperCase()) {
  edad_conyuge = prompt("¿Qué edad tiene su esposo/a?");
  edad_conyuge_numero = parseInt(edad_conyuge);
}

var hijos = prompt("¿Tiene hijos o hijas? (SI/NO)");
var cantidad_hijos_numero = 0;

if ("SI" == hijos.toUpperCase()) {
  var cantidad = prompt("¿Cuántos hijos tiene? Ingrese solamente números");
  cantidad_hijos_numero = parseInt(cantidad);
}

// Convirtiendo la edad del asegurado a número
var edad_numero = parseInt(edad);

// 1. Recargo por la edad del asegurado
if (edad_numero >= 18 && edad_numero < 25) {
  recargo = precio_base * edad_18;
  recargo_total = recargo_total + recargo;
} else if (edad_numero >= 25 && edad_numero < 50) {
  recargo = precio_base * edad_25;
  recargo_total = recargo_total + recargo;
} else if (edad_numero >= 50) {
  recargo = precio_base * edad_50;
  recargo_total = recargo_total + recargo;
}

// 2. Recargo por la edad del conyuge
if ("SI" == casado.toUpperCase()) {
  if (edad_conyuge_numero >= 18 && edad_conyuge_numero < 25) {
    recargo = precio_base * casado_18;
    recargo_total = recargo_total + recargo;
  } else if (edad_conyuge_numero >= 25 && edad_conyuge_numero < 50) {
    recargo = precio_base * casado_25;
    recargo_total = recargo_total + recargo;
  } else if (edad_conyuge_numero >= 50) {
    recargo = precio_base * casado_50;
    recargo_total = recargo_total + recargo;
  }
}

// 3. Recargo por la cantidad de hijos
if (cantidad_hijos_numero > 0) {
  recargo = (precio_base * hijos_recargo) * cantidad_hijos_numero;
  recargo_total = recargo_total + recargo;
}

// Resultado Final
precio_final = precio_base + recargo_total;

alert("Para el asegurado " + nombre);
alert("El recargo total será de: " + recargo_total);
alert("El precio final será de: " + precio_final);