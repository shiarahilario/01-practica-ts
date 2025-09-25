"use strict";
// ----------------------------------------------------------------------------------------- //
Object.defineProperty(exports, "__esModule", { value: true });
const ejercicioocho = (arr, valor) => {
    return arr.includes(valor);
};
console.log(ejercicioocho([1, 2, 3, 4, 5], 3));
console.log(ejercicioocho([1, 2, 3, 4, 5], 7));
// ----------------------------------------------------------------------------------------- //
function ejercicionueve(arr) {
    return arr.sort();
}
console.log(ejercicionueve(["pera", "manzana", "uva", "banana"]));
// ----------------------------------------------------------------------------------------- //
const ejerciciodiez = (arr) => {
    return arr.reverse();
};
console.log(ejerciciodiez([1, 2, 3, 4, 5]));
// ----------------------------------------------------------------------------------------- //
function ejercicioonce(arr) {
    return arr.slice(0, 5);
}
console.log(ejercicioonce([10, 20, 30, 40, 50, 60, 70]));
console.log(ejercicioonce(["a", "b", "c", "d", "e", "f", "g"]));
// ----------------------------------------------------------------------------------------- //
const ejerciciodoce = (numeros) => {
    const copia = [...numeros];
    copia.splice(2, 1);
    return copia;
};
console.log(ejerciciodoce([10, 20, 30, 40, 50]));
// ----------------------------------------------------------------------------------------- //
function ejerciciotrece(arr1, arr2) {
    return arr1.concat(arr2);
}
console.log(ejerciciotrece([1, 2, 3], [4, 5, 6]));
// ----------------------------------------------------------------------------------------- //
const ejerciciodieciseis = () => {
    return new Array(5).fill(0);
};
console.log(ejerciciodieciseis());
// ----------------------------------------------------------------------------------------- //
const ejercicioveinte = (texto) => {
    return Array.from(texto);
};
console.log(ejercicioveinte("Hola"));
// ----------------------------------------------------------------------------------------- //
function ejercicio21(texto) {
    return texto.charAt(0);
}
console.log(ejercicio21("Mundo"));
// ----------------------------------------------------------------------------------------- //
const ejercicio22 = (texto, palabra) => {
    return texto.includes(palabra);
};
console.log(ejercicio22("Me gusta programar en TypeScript", "programar"));
// ----------------------------------------------------------------------------------------- //
function ejercicio23(texto) {
    return texto.startsWith("Hola");
}
console.log(ejercicio23("Hola mundo"));
console.log(ejercicio23("Adiós mundo"));
// ----------------------------------------------------------------------------------------- //
const ejercicio24 = (texto) => {
    return texto.endsWith(".com");
};
console.log(ejercicio24("www.google.com"));
console.log(ejercicio24("pagina.org"));
// ----------------------------------------------------------------------------------------- //
function ejercicio25(texto) {
    return texto.toUpperCase();
}
console.log(ejercicio25("hola mundo"));
// ----------------------------------------------------------------------------------------- //
const ejercicio26 = (texto) => {
    return texto.toLowerCase();
};
console.log(ejercicio26("HoLa MuNdO"));
// ----------------------------------------------------------------------------------------- //
function ejercicio27(texto) {
    return texto.trim();
}
console.log(ejercicio27("   Hola mundo   "));
// ----------------------------------------------------------------------------------------- //
const ejercicio28 = (palabra) => {
    return palabra.repeat(3);
};
console.log(ejercicio28("Hola "));
// ----------------------------------------------------------------------------------------- //
function ejercicio29(texto, vieja, nueva) {
    return texto.replace(vieja, nueva);
}
console.log(ejercicio29("El perro corre", "perro", "gato"));
// ----------------------------------------------------------------------------------------- //
const ejercicio30 = (oracion) => {
    return oracion.split(" ");
};
console.log(ejercicio30("Aprender TypeScript es cool"));
// ----------------------------------------------------------------------------------------- //
function ejercicio31(texto) {
    return texto.substring(0, 5);
}
console.log(ejercicio31("Programación"));
// ----------------------------------------------------------------------------------------- //
const ejercicio32 = (texto) => texto.slice(-4);
console.log(ejercicio32("Programación"));
// ----------------------------------------------------------------------------------------- //
function ejercicio35(texto) {
    return texto.match(/[aeiouáéíóúü]/gi) ?? [];
}
console.log(ejercicio35("Educación"));
// ----------------------------------------------------------------------------------------- //
const ejercicio36 = (texto) => texto.search(/[aeiouáéíóúü]/i);
console.log(ejercicio36("xyzÁrbol"));
// ----------------------------------------------------------------------------------------- //
function ejercicio39(a, b) {
    return a.localeCompare(b);
}
console.log(ejercicio39("café", "cafe"));
// ----------------------------------------------------------------------------------------- //
const ejercicio42 = (...nums) => Math.min(...nums);
console.log(ejercicio42(4, 10, -2, 7));
// ----------------------------------------------------------------------------------------- //
function ejercicio43(n) {
    return Math.round(n);
}
console.log(ejercicio43(3.6));
// ----------------------------------------------------------------------------------------- //
function ejercicio45(n) {
    return Math.ceil(n);
}
console.log(ejercicio45(3.1));
// ----------------------------------------------------------------------------------------- //
const ejercicio46 = () => Math.random();
console.log(ejercicio46());
// ----------------------------------------------------------------------------------------- //
function ejercicio47(n) {
    return Math.sqrt(n);
}
console.log(ejercicio47(16));
// ----------------------------------------------------------------------------------------- //
const ejercicio48 = (base, exp) => Math.pow(base, exp);
console.log(ejercicio48(2, 3));
// ----------------------------------------------------------------------------------------- //
function ejercicio49(n) {
    return Math.abs(n);
}
console.log(ejercicio49(-15));
// ----------------------------------------------------------------------------------------- //
function ejercicio51(valor) {
    return isNaN(Number(valor));
}
console.log(ejercicio51("abc"));
console.log(ejercicio51("123"));
// ----------------------------------------------------------------------------------------- //
function ejerc55(n) {
    return Math.trunc(n);
}
console.log(ejerc55(7.89));
// ----------------------------------------------------------------------------------------- //
function ejerc86() {
    return new Date();
}
console.log(ejerc86());
// ----------------------------------------------------------------------------------------- //
const ejerc87 = () => new Date().getFullYear();
console.log(ejerc87());
// ----------------------------------------------------------------------------------------- //
function ej88() {
    return new Date().getMonth() + 1;
}
console.log(ej88());
// ----------------------------------------------------------------------------------------- //
const ej89 = () => new Date().getDay();
console.log(ej89());
// ----------------------------------------------------------------------------------------- //
function ej90() {
    return new Date().toLocaleDateString("es-ES");
}
console.log(ej90());
// ----------------------------------------------------------------------------------------- //
const ej91 = (fecha, nuevoa) => {
    fecha.setFullYear(nuevoa);
    return fecha;
};
console.log(ej91(new Date(), 2198));
// ----------------------------------------------------------------------------------------- //
//# sourceMappingURL=cont.js.map