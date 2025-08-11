//operasi string

// 1. char at
let dataString = "abcd";
dataChar = dataString.charAt(0);
console.log(`caracter pada index 0 = ${dataChar}`);
dataChar = dataString.charAt(1);
console.log(`caracter pada index 1 = ${dataChar}`);
dataChar = dataString.charAt(2);
console.log(`caracter pada index 2 = ${dataChar}`);
dataChar = dataString.charAt(3);
console.log(`caracter pada index 3 = ${dataChar}`);
dataChar = dataString.charAt(4);
console.log(`caracter pada index 4 = ${dataChar}`);

// 2. menyambung string
let namaDepan = "ucup";
let namaBelakang = "surucup";

let namaLengkap = namaDepan.concat(' ', namaBelakang, ' si keren');
console.log(namaLengkap);

// 3. mengambil index
console.log(namaLengkap.indexOf('k'));
console.log(namaLengkap.indexOf('u'));

// 4. mengambil sub string
console.log(namaLengkap.substring(5,12));
console.log(namaLengkap.substring(12,5));

// 5. slice
console.log(namaLengkap.slice(12,5));
console.log(namaLengkap.slice(5,12));

// 6. replace
namaLengkap= namaLengkap.replace('ucup surucup', 'otong srotong');
console.log(namaLengkap);

// 7. toLower
console.log(namaLengkap.toLowerCase());

// 8. uppercase
console.log(namaLengkap.toUpperCase());

// 9. extract data number
let dataString2 = '10';
console.log(typeof dataString2);
let dataInteger = parseInt(dataString2);
console.log(dataInteger);
console.log(typeof dataInteger);