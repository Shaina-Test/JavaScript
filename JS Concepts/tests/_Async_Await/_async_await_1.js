//If it's a function, we write `async`. If it is a statement, we write `await`. 
 async function testapi() {
    try{
        let result = await Promise.reject("503 reject");
    
    }catch (error){
        console.log("Error:", error);
    }
    finally{
        console.log("Cleanup")
    }
    
 }
 testapi();
 //output - Error: 503 reject
//Cleanup
//===============================================
