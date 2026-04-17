function changeImage(el){

// تغيير الصورة الكبيرة
document.getElementById("mainImage").src = el.src;


// تحديد ألوان الخلفية لكل جهاز
const colors = {

"0.png":"#d9d9d9", // silver
"1.png":"#D4A017", // gold
"2.png":"#1f1f1f", // black
"3.png":"#d6b4be", // pink
"4.png":"#123b52", // blue

"5.png":"#8b0000", // red
"6.png":"#d97732", // orange
"7.png":"#4c3a61", // purple
"8.png":"#cde6d8", // mint
"9.png":"#183c27"  // green

};


// اسم الصورة اللي ضغطت عليها
let fileName = el.src.split('/').pop();


// تغيير الخلفية
document.body.style.background=
colors[fileName];

}