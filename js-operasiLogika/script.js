// operator logika

// And, OR, Not

let data_bool = true;
console.log(data_bool);

// 1. Not
console.log(!data_bool); //data boolean
console.log(!!data_bool);
console.log(!1);

// 2. OR (operasi antara dua variabel boolean)
// A.    true true  false false
// B.    true false truu  false
// Hasil true true nture  false

console.log(`true || true, Hasil = ${true || true}`);
console.log(`true || false, Hasil = ${true || false}`);
console.log(`false || true, Hasil = ${false || true}`);
console.log(`false || false, Hasil = ${false || false}`);

// 3. AND -> && (operasi antara dua variabel boolean)
console.log(`true && true, Hasil = ${true && true}`);
console.log(`true && false, Hasil = ${true && false}`);
console.log(`false && true, Hasil = ${false && true}`);
console.log(`false && false, Hasil = ${false && false}`);
