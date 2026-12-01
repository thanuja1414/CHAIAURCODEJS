//immediately invoked function expressions 

// function connection(){
//     console.log("DB connected")
// }
// connection()


//named iife
(function connection(){
    console.log("DB connected")
})(); // immediately invoked function doesnt know when to end , so it's necessary to actually put a ;

// ()() -> first paranthese wrap is function definition and the second parantheses wrap is function call.we do this to avoid global scope pollution or global scope variable pollution


//unnamed iife
(()=>{
    console.log("DB connected two")
})();

((name)=>{
    console.log(`welcome ${name}`)
})("jimin")
