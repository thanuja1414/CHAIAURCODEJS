// scope is different when checked in windows and when checked with nodejs
var c =300
let a = 40
if(true){
    let a=30
    const b=10
    console.log("inner : ",a)
}
console.log(a)

//nested scope - closure

function one(){
    const name = "tanuja"
    function two(){
        const website = "username"
        console.log(name)
    }
    two()

}
one()



//hoisting 

console.log(addOne(5)) // function can be called before it was declared
function addOne(num){
    return  num+1
}
//console.log(addTwo(6)) // function can't be called before it was declared - output :  Cannot access 'addTwo' before initialization
const addTwo = function(num){
    return num+2
}
console.log(addTwo(6)) 

