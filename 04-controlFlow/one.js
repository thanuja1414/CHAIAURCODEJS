/*
if(condition){

}
*/
const score =200
if(score>100){
    const power = "fly"
    console.log(`user power is ${power}`)
}
// console.log(`user power is ${power}`) -> this statement wont be executed becoz the "power" variable scope is only within "if". if the variable "power" is declared as "var" then it would print the value even outside the scope.

const balance = 100
if (balance<500) console.log("yes");
const result  = balance>500?"yes":"no"
console.log(result)