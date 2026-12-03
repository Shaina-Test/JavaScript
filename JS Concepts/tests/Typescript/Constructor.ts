//A function inside the class is called a method. If it is outside the class, then it is still called the function, and we have to write `function` keyword. 
class credentials{
    #apikey;
    constructor(key, application){
        this.#apikey = key;
        this.app = application;
    }
    guestapplication(){
        return "guestapp" + this.#apikey;
    }
}
let call = new credentials("1234", "dgst");
console.log(call.app);
const token = call.guestapplication();
console.log(token);

// dgst
// guestapp1234
//======================================================================

class car{
    constructor(Kushaq, Kylaq){
        this.skoda1 = Kushaq;
        this.skoda2 = Kylaq;
    }
    performance(){
        return "Fullspeed"+ this.skoda1;
    }
    
}
let skoda3 = new car("20", "15");
let skoda4 = skoda3.performance();
    console.log(skoda4);
//==========================================================================
class Car {
  // 1. Declare what properties every Car will have (with TypeScript types)
  brand;
  color;

  // 2. The Constructor: Runs automatically when you type "new Car(...)"
  constructor(brandName, carColor) {
    this.brand = brandName; // "this" means THIS specific car being built right now
    this.color = carColor;
  }

  drive() {
    console.log(`Driving my ${this.color} ${this.brand}!`);
  }
}

// 3. Creating actual objects triggers the constructor automatically!
const car1 = new Car("Tesla", "Red");
const car2 = new Car("BMW", "Black");

car1.drive(); // Output: "Driving my Red Tesla!"
car2.drive(); // Output: "Driving my Black BMW!"
//==================================================================
class cartwo{
    constructor(brand, color){
         this.brand = brand;
        this.color = color;
    }
    driver(){
     console.log(`Iam driving ${this.color} ${this.brand}`);
    }
}
let me1 = new cartwo("Skoda", "Red");
let me2 = new cartwo("Tekton", "Monngrey");
me1.driver();
me2.driver();
//=====================================================================
