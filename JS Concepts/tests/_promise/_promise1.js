// A Promise is an object representing a future result. It solves "Callback Hell" by letting you chain tasks in a clean, readable list.
// Real-World Analogy: Instead of taking your phone number, the cashier hands you a plastic restaurant buzzer (a Promise). Right now, you don't have the burger—you just have a promise that you'll get one.
// Pending: You are waiting at your table; the buzzer hasn't gone off yet.
// Fulfilled (Resolved): The buzzer vibrates and flashes green! You get your burger (.then()).
// Rejected: The buzzer flashes red because they ran out of burger buns (.catch()).

function noodels65(){
    return new Promise((resolve,reject)=>{
        let doubleeggchickenFR = false;

        setTimeout(()=>{
            if(doubleeggchickenFR){
                resolve("FR is done")
            }else{
                reject("out of stock")
            }
        },2000);
});
}
noodels65()
    .then((FR)=> {
        console.log(FR);
        return "got the FR";
    })
    .then((onion)=>{
        console.log(onion);
    return "got the onion";})
    .catch((not)=>{
        console.log(not);
        return "did not get anything";
    })
    .then((finalMessage) => {
    console.log(finalMessage); // Prints "got the onion" (if true) OR "did not get anything" (if false)
  });

//===========================================
Promise.resolve(1)
.then(function (val){
    console.log(val);
    return val + 1;
})
.then(function (val){
    console.log(val);
    return val +1 ;
})
.then(function(val){
    console.log(val);
});
//output - 123
//========================================
Promise.resolve("Start")
.then(function (val){
    console.log(val);
    throw new Error("Broke1");
})
.then(function(){
    console.log("no run");
})
.catch(function(err){
    console.log("caught:", err.message);
});

//Output - caught: Broke1

//====================================
Promise.reject("Iam rejecting")
.then(function(val){
    console.log("Data:", val);
})
.catch(function(err){
    console.log("Error", err );
})
.finally(function(){
    console.log("Cleanup done");
})

//Output- Cleanup done
//=============================================
Promise.resolve("Quick").then(function(val){console.log(val);})
Promise.reject("Notquick").catch(function(err){console.log(err);})
//Output - 
// Quick
// Notquick
//===============================================
let t1 = Promise.resolve("Login: Pass");
let t2 = Promise.resolve("Serach: Pass");
let t3 = Promise.resolve("Logout: Pass");

Promise.all([t1,t2,t3]).then(function(results){
    console.log(results);
});
//Output - ['Login: Pass', 'Serach: Pass', 'Logout: Pass']
//===========================================
let p1 = Promise.resolve("Pass");
let p2 = Promise.reject("Fail");
let p3 = Promise.resolve("Pass1");

Promise.all([p1,p2,p3])
.then(function(r){
    console.log("All:", r);
})
.catch(function(e){
    console.log("All:",e)
})
//Output- All: Fail
//=========================================
Promise.allSettled([
    Promise.resolve("API 200"),
    Promise.reject("API 500"),
    Promise.resolve("API 201")
])
.then(function(results){
    results.forEach(function(r){
        console.log(r)  
    });
})
//Output -
// {status: 'fulfilled', value: 'API 200'}
// {status: 'rejected', reason: 'API 500'}
// {status: 'fulfilled', value: 'API 201'}

//==============================================
