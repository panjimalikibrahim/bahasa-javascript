// number -> 64 bit 2^1024

let nilai_int = 10; //integer -> nilai bilangan bulat
let nilai_float = 9.87; //float

console.log(typeof nilai_int);

//menggunakan data ini gimna?
let angka = 5.6786;

let angka_int = parseInt(angka);
console.log(angka_int);

let angka2 = 10;
let angka2_float = parseFloat(angka2);
console.log(angka2_float);

//merubah string
let data = "10.98";
console.log(data);
console.log(parseInt(data));
console.log(parseFloat(data)+10);

//contoh
let pembelian = "10000";
let pajak = 1200;
let bayar = parseInt(pembelian) + pajak;
console.log(bayar);