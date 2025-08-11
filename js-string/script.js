let dataString = "data string";
console.log(dataString);

// 1. escaping string (\' \" \\ \n \r \t \b \f)
let data1 = "ucup berkata 'apa kabar dunia' ";
console.log(data1);
let data2 = "otong berkata \"tetep asyik\"";
console.log(data2);
let data3 = "zuki berjalan jalan di tepi pantai, \nkeren";
console.log(data3);

// 2. literal string
let namaDepan = "panji";
let namaBelakang = "malik";
let umur =  7;
let namaLengkap = umur + " " + namaDepan + " " + namaBelakang;
console.log(namaLengkap);

//lebih elegen supaya ini tidak bikin eror
let biodata = `${namaDepan} ${namaBelakang} dengan umur ${umur}`;
console.log(biodata);
