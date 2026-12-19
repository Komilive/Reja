  /////////////////////////// MIT TASK K

  function countVowels(text) {
    let count = 0;
    const vowels = "aeiou";

    for (const letter of text.toLowerCase()) {

      if(vowels.includes(letter)) {
        count++;
      }
    }

    return count;
  }

  console.log(countVowels("elevene"));
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  /* ////////////////////// MIT TASK F

  function findDoublers(text) {
    let seen = "";

    for (const letter of text) {
      if (seen.includes(letter)) {
        return true;
      } 

      seen += letter;
    }

    return false;
  }

  console.log(findDoublers("bella"));
  console.log(findDoublers("doubles"))
  */






















//////////////////////// MIT TASK  D

 /*function checkContent(first, second) {
  if(first.length !== second.length) {
    return false;
  }

  const  firstLetters = first.split("");
  const  secondLetters = second.split("");

   const firstSorted = firstLetters.sort().join("");
  const secondSorted = secondLetters.sort().join("");

  return firstSorted === secondSorted;


}

console.log(checkContent("rubob", "bobur"));

*/


////////////////////// MIT TASK C

 
/* class Shop {
  constructor(non, lagmon, cola) {
    this.non = non;
    this.lagmon = lagmon;
    this.cola = cola;
  }

  qoldiq() {
    console.log(
      `Hozir ${new Date().getHours()}:${new Date().getMinutes()} da ${this.non} ta non, ${this.lagmon} ta lag'mon va ${this.cola} ta cola mavjud`
    );
  }

  sotish(mahsulot, soni) {
    if (mahsulot === "non") this.non -= soni;
    if (mahsulot === "lag'mon") this.lagmon -= soni;
    if (mahsulot === "cola") this.cola -= soni;

    console.log(`${mahsulot} sotldi`);
  }

  qabul(mahsulot, soni) {
    if (mahsulot === "non") this.non += soni;
    if (mahsulot === "lag'mon") this.lagmon += soni;
    if (mahsulot === "cola") this.cola += soni;

    console.log(`${mahsulot} qabul qilindi`);
  }
}

const shop = new Shop(4, 5, 2);

shop.qoldiq();
shop.sotish("non", 3);
shop.qabul("cola", 4);
shop.qoldiq(); */












////////////// MIT TASK B

/*function countDigits(text) {
  let count = 0;

  for (const character of text) {
    if (character >= "0" && character <= "9") {
      count++;
    }
  }

  return count;
}

console.log(countDigits("ad2a54y79w6et0sfgb9")); */


















/////// MIT TASK A

/*function countLetter(letter,word) { // ikki parametirli function yaratdik

    let count = 0; // boshlangich qiymatini 0 ga tengladik
    for (let i = 0; 
        i < word.length; i++) { // sozlarni harflarni lengthni boshidan oxirigacha tekshirish
    if (word[i] === letter) { // ayni hozirgi harf qidrliyotgan harfga tengligini tekshirish uchun
        count++; // agar teng bolsa, hisobni 1 ta oshir
    }
 }

 return count; 
}

console.log(countLetter("c", "succecced")) // natijani console ga chiqarldi   */
























/*console.log ("Jack Ma maslahatlari");

const list = [
    "yahshi talaba boling", // 0-20
    "togri boshliq tanlang va koproq hato qiling", // 20-30
    "uzingizga ishlashingizni boshlang", // 30-40
    "siz kuchli bolgan narsalarni qiling", // 40-50
    "yoshlarga investitsiya qiling", // 50-60
    "endi dam oling, foydasi yoq endi", // 60
];

/// CALLBACK FUNCTIONS

//function maslahatBering(a, callback) {
   // if (typeof a !=="number") callback("insert a number", null);
   // else if (a <= 20) callback(null, list[0]);
    else if (a > 20 && a <= 30) callback(null, list[1]);
    else if (a > 30 && a <= 40) callback(null, list[2]);
    else if (a > 40 && a <= 50) callback(null, list[3]);
    else if (a > 50 && a <= 60) callback(null, list[4]);
    else {
        //setTimeout(function () {
           // callback(null, list[5]);
       // }, 5000); 

         //setInterval(function () {
           // callback(null,list[5]);
        // }, 1000);
        
   // }
// } 


 console.log("passed here 0");
maslahatBering(65, (err, data) => {
    if (err) console.log("ERROR:", err);
    else {
        console.log(data);
    }
});
console.log("passed here 1"); */




/////////////////////////////////////////////////////////////////////////////////////




/////   ASYNC FUNCTIONS


/*            async function maslahatBering(a) {
    if (typeof a !=="number") throw new Error("insert a number");
    else if (a <= 20) return list[0];
    else if (a > 20 && a <= 30) return list[1];
    else if (a > 30 && a <= 40) return list[2];
    else if (a > 40 && a <= 50) return list[3];
    else if (a > 50 && a <= 60) return list[4];
    else {
      
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                resolve(list[5]);
            }, 5000);
        });

         return list[5];
         setTimeout(function () {
            callback(null, list[5]);
        }, 5000);  
        
    }
}                        */

// then/catch

/*console.log("passed here 0");
maslahatBering(65)
    .then((data) => {
        console.log("javob:", data);
    })
    .catch((err) => {
        console.log("ERROR:", err);
    });
    console.log("passed here 1"); */



  /*  // asyn/wait 
async function run() {
    let javob = await maslahatBering(20);
    console.log(javob);
    javob = await maslahatBering(31);
    console.log(javob);
    javob = await maslahatBering(41);
    console.log(javob);
}
run();*/