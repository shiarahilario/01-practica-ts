// ----------------------------------------------------------------------------------------- //

const ejercicioocho = (arr: number[], valor: number): boolean => {
  return arr.includes(valor);
};

console.log(ejercicioocho([1, 2, 3, 4, 5], 3)); 
console.log(ejercicioocho([1, 2, 3, 4, 5], 7)); 

// ----------------------------------------------------------------------------------------- //

function ejercicionueve(arr: string[]): string[] {
  return arr.sort();
}

console.log(ejercicionueve(["pera", "manzana", "uva", "banana"]));

// ----------------------------------------------------------------------------------------- //

const ejerciciodiez = (arr: any[]): any[] => {
  return arr.reverse();
};

console.log(ejerciciodiez([1, 2, 3, 4, 5]));

// ----------------------------------------------------------------------------------------- //
function ejercicioonce<T>(arr: T[]): T[] {
  return arr.slice(0, 5);
}

console.log(ejercicioonce([10, 20, 30, 40, 50, 60, 70]));
console.log(ejercicioonce(["a", "b", "c", "d", "e", "f", "g"]));

// ----------------------------------------------------------------------------------------- //

const ejerciciodoce = (numeros: number[]): number[] => {
  const copia = [...numeros]; 
  copia.splice(2, 1); 
  return copia;
};

console.log(ejerciciodoce([10, 20, 30, 40, 50])); 

// ----------------------------------------------------------------------------------------- //

function ejerciciotrece<T>(arr1: T[], arr2: T[]): T[] {
  return arr1.concat(arr2);
}

console.log(ejerciciotrece([1, 2, 3], [4, 5, 6])); 

//-----------------------------------------------------------------------------------------//

function ejercicioquince(numeroz: number[]): number[] {
  return numeroz.flatMap((num: number) => [num, num * 2]);
}
console.log(ejercicioquince([1, 2, 3])); 

// ----------------------------------------------------------------------------------------- //

const ejerciciodieciseis = (): number[] => {
  return new Array(5).fill(0);
};

console.log(ejerciciodieciseis()); 

// ----------------------------------------------------------------------------------------- //

const ejercicioveinte = (texto: string): string[] => {
  return Array.from(texto);
};

console.log(ejercicioveinte("Hola")); 

// ----------------------------------------------------------------------------------------- //

function ejercicio21(texto: string): string {
  return texto.charAt(0);
}

console.log(ejercicio21("Mundo")); 

// ----------------------------------------------------------------------------------------- //
const ejercicio22 = (texto: string, palabra: string): boolean => {
  return texto.includes(palabra);
};

console.log(ejercicio22("Me gusta programar en TypeScript", "programar")); 

// ----------------------------------------------------------------------------------------- //

function ejercicio23(texto: string): boolean {
  return texto.startsWith("Hola");
}

console.log(ejercicio23("Hola mundo"));
console.log(ejercicio23("Adiós mundo")); 

// ----------------------------------------------------------------------------------------- //

const ejercicio24 = (texto: string): boolean => {
  return texto.endsWith(".com");
};

console.log(ejercicio24("www.google.com")); 
console.log(ejercicio24("pagina.org")); 

// ----------------------------------------------------------------------------------------- //
function ejercicio25(texto: string): string {
  return texto.toUpperCase();
}

console.log(ejercicio25("hola mundo")); 

// ----------------------------------------------------------------------------------------- //
const ejercicio26 = (texto: string): string => {
  return texto.toLowerCase();
};

console.log(ejercicio26("HoLa MuNdO")); 

// ----------------------------------------------------------------------------------------- //

function ejercicio27(texto: string): string {
  return texto.trim();
}

console.log(ejercicio27("   Hola mundo   ")); 

// ----------------------------------------------------------------------------------------- //
const ejercicio28 = (palabra: string): string => {
  return palabra.repeat(3);
};

console.log(ejercicio28("Hola ")); 

// ----------------------------------------------------------------------------------------- //
function ejercicio29(texto: string, vieja: string, nueva: string): string {
  return texto.replace(vieja, nueva);
}

console.log(ejercicio29("El perro corre", "perro", "gato")); 

// ----------------------------------------------------------------------------------------- //

const ejercicio30 = (oracion: string): string[] => {
  return oracion.split(" ");
};

console.log(ejercicio30("Aprender TypeScript es cool")); 


// ----------------------------------------------------------------------------------------- //

function ejercicio31(texto: string): string {
  return texto.substring(0, 5);
}

console.log(ejercicio31("Programación")); 
// ----------------------------------------------------------------------------------------- //

const ejercicio32 = (texto: string): string => texto.slice(-4);
console.log(ejercicio32("Programación")); 

// ----------------------------------------------------------------------------------------- //

function ejercicio35(texto: string): string[] {
  return texto.match(/[aeiouáéíóúü]/gi) ?? [];
}
console.log(ejercicio35("Educación")); 

// ----------------------------------------------------------------------------------------- //

const ejercicio36 = (texto: string): number => texto.search(/[aeiouáéíóúü]/i);
console.log(ejercicio36("xyzÁrbol")); 

// ----------------------------------------------------------------------------------------- //

function ejercicio39(a: string, b: string): number {
  return a.localeCompare(b);
}
console.log(ejercicio39("café", "cafe")); 

// ----------------------------------------------------------------------------------------- //

const ejercicio42 = (...nums: number[]): number => Math.min(...nums);
console.log(ejercicio42 (4, 10, -2, 7)); 

// ----------------------------------------------------------------------------------------- //

function ejercicio43(n: number): number {
  return Math.round(n);
}
console.log(ejercicio43(3.6)); 

// ----------------------------------------------------------------------------------------- //

function ejercicio45(n: number): number {
  return Math.ceil(n);
}
console.log(ejercicio45(3.1)); 

// ----------------------------------------------------------------------------------------- //
const ejercicio46 = (): number => Math.random();
console.log(ejercicio46());

// ----------------------------------------------------------------------------------------- //
function ejercicio47(n: number): number {
  return Math.sqrt(n);
}
console.log(ejercicio47(16)); 

// ----------------------------------------------------------------------------------------- //
const ejercicio48 = (base: number, exp: number): number => Math.pow(base, exp);
console.log(ejercicio48(2, 3)); 

// ----------------------------------------------------------------------------------------- //

function ejercicio49(n: number): number {
  return Math.abs(n);
}
console.log(ejercicio49(-15)); 

// ----------------------------------------------------------------------------------------- //

function ejercicio51(valor: unknown): boolean {
  return isNaN(Number(valor));
}
console.log(ejercicio51("abc"));
console.log(ejercicio51("123")); 

// ----------------------------------------------------------------------------------------- //
function ejerc55(n: number): number {
  return Math.trunc(n);
}
console.log(ejerc55(7.89)); 

// ----------------------------------------------------------------------------------------- //

function ejerc86(): Date {
  return new Date();
}
console.log(ejerc86()); 

// ----------------------------------------------------------------------------------------- //

const ejerc87 = (): number => new Date().getFullYear();
console.log(ejerc87()); 

// ----------------------------------------------------------------------------------------- //

function ej88(): number {
  return new Date().getMonth() + 1; 
}
console.log(ej88()); 

// ----------------------------------------------------------------------------------------- //

const ej89 = (): number => new Date().getDay();
console.log(ej89()); 

// ----------------------------------------------------------------------------------------- //

function ej90(): string {
  return new Date().toLocaleDateString("es-ES"); 
}
console.log(ej90()); 

// ----------------------------------------------------------------------------------------- //

const ej91 = (fecha: Date, nuevoa: number): Date => {
  fecha.setFullYear(nuevoa);
  return fecha;
};
console.log(ej91 (new Date(), 2198)); 

// ----------------------------------------------------------------------------------------- //
