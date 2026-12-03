//You need to create a class with the name of Calculator where you will 
// have different methods available for some subtraction, modulus, division, 
// and multiplication. What will happen is you will basically create an object with 
// the two variables. You will basically give the output of some subtraction, modulus, 
// division, and multiplication

class Calculator {
    constructor(a, b) {
        this.a = a;
        this.b = b;
    }

    subtraction() {
        return this.a - this.b;
    }

    modulus() {
        return this.a % this.b;
    }

    division() {
        if (this.b === 0) {
            return "Cannot divide by zero";
        }
        return this.a / this.b;
    }

    multiplication() {
        return this.a * this.b;
    }
}

const calc = new Calculator(10, 5);
console.log("Subtraction:", calc.subtraction());
console.log("Modulus:", calc.modulus());
console.log("Division:", calc.division());
console.log("Multiplication:", calc.multiplication());

//================================================================
//otherway
class calculator1{
    subtraction1(a,b){
return a-b;
    }
    division(a,b){
        return a/b;
    }

}const calc1 = new calculator1();
console.log(calc1.division(2,4));
console.log(calc1.subtraction1(2,4));
//=========================Other way ==============================
class cali2{
    a1 = 10;
    b2 = 20;
    sub1(){
        return this.a1 - this.b2;
    }
    div1(){
        return this.a1 / this.b2;
    }
}
const cal2 = new cali2();
console.log(cal2.sub1());
console.log(cal2.div1());
//=========================================================
// When you DO want a constructor
// When you want to pass different values when creating each 
// object (e.g., new Calculator(10, 5) and new Calculator(20, 4)), 
// or run setup code automatically upon creation.
//====================================================================
