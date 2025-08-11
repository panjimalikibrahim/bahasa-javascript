// 1. Variabel dengan let
let nama = "zuki muzaki";

// tampilkan nama
console.log(nama);

// kita ubah nilai variavel nama
nama = "izzul ramadhan";
console.log(nama);

// 2. Variabel dengan  var
var namaDepan = "panji";
console.log(namaDepan);
namaDepan = "otong";
console.log(namaDepan);

// kelakuan dari var
let namaBelakang = "surucup";
{
    let namaBelakang = "surotong";
    console.log(namaBelakang);
}
console.log(namaBelakang);

//kelakuan dari var
var namaTengah = "malik";
{
    var namaTengah = "irul";
    console.log(namaTengah);
}
console.log(namaTengah);

 // contoh khusus tanpa keyword akan jadi var
 gorengan = "bala-bala";
 {
    gorengan = "combro";
 }
 console.log(gorengan);

// 3. const
 const TTL = "10 maret 2012";
 console.log(TTL);
 //TTL = "11 maret 2012"; //gak boleh dilakukan karena sudah janji constan
 
