//tipe data boolean

let data_bool1 = false;
console.log(data_bool1);

let data_bool2 = (3<10);
console.log(data_bool2);

let data_bool3 = ("ucup" == "otong");
console.log(data_bool3); 

let data_bool4 = (false == 0);
console.log(data_bool4)

// NaN dan Undefind

//NaN = Not a Number 
console.log(`akar dari -1 :${Math.sqrt(-1)}`);
console.log(`"ucup" / "otong" :${"ucup" / "otong"}`);
console.log(`"ucup" * "otong" :${"ucup" * "otong"}`);
console.log(`"ucup" + "otong" :${"ucup" + "otong"}`);
console.log(`"ucup" - "otong" :${"ucup" - "otong"}`);

let data = parseInt("test123");
console.log(data + 5); // NaN tidak bisa di operasikan lagi

//underfine
let a;
console.log(`a = ${a}`);
console.log(Math.sqrt(4));
console.log(console.log("test"));