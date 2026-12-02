/*

falsy values:
-> false
-> -0
-> 0
-> BigInt (0n)
-> ""
-> null
-> undefined
-> NaN

truthy values:
-> "0"
-> 'false'
-> " "
-> []
-> {}
-> function(){} - empty function

*/

const userMail = [] // actually mail should be there but lets take an array 
if(userMail.length === 0){
    console.log("array is empty")
}

const myObj = {}
if(Object.keys(myObj).length===0){ //object.keys() creates an array of keys , so if no keys are present then array is empty so object is empty
    console.log("object is empty")
}

// false == 0 -> true
// false == "" -> true
// 0 == '' -> true

// nullish coalescing operator (??) : null , undefined

let val1
val1 = 5 ?? 10
console.log(val1)
val1 = null ?? 10
console.log(val1)

variable2 = undefined ?? 15
console.log(variable2)

var3 = null ?? 20 ?? 10
console.log(var3)