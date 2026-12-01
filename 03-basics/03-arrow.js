const user={
    name:"tanu",
    price:999,
    welcomeMessage: function(){
        console.log(`${this.name}! welcome to website!`)
        console.log(this)
    }
}
// this keyword refers to current context 
user.welcomeMessage()
user.name="sam"
user.welcomeMessage()

console.log(this) // refers to an empty object in node enviroment because there is no context in global 

/*
the browser's global object is window object , so when we write console.log(this) in browser console , we get window object. that is how it tracks events and submissions , those activities dont take place in nodejs so the global object is empty
*/

function func(){
    console.log(this)
}
func()

/* output:
<ref *1> Object [global] {
  global: [Circular *1],
  clearImmediate: [Function: clearImmediate],
  setImmediate: [Function: setImmediate] {
    Symbol(nodejs.util.promisify.custom): [Getter]
  },
  clearInterval: [Function: clearInterval],
  clearTimeout: [Function: clearTimeout],
  setInterval: [Function: setInterval],
  setTimeout: [Function: setTimeout] {
    Symbol(nodejs.util.promisify.custom): [Getter]
  },
  queueMicrotask: [Function: queueMicrotask],
  structuredClone: [Function: structuredClone],
  atob: [Function: atob],
  btoa: [Function: btoa],
  performance: [Getter/Setter],
  fetch: [Function: fetch],
  crypto: [Getter],
  navigator: [Getter]
}
*/

function printName(){
    const name = "tanu"
    console.log(name)
    console.log(this.name)
}
printName() // output : tanu  undefined
// in functions this cant print the name 

const printName2 = function(){
    const name = "priya"
    console.log(name)
    console.log(this.name)
}
printName2()


//arrow functions 

const func2 = ()=>{
    let name = "manu"
    console.log(this) // empty object 
    console.log(this.name) // undefined
}
func2()


//declaring arrow functions

const addTwo = (a,b)=>{
    return a+b
}
console.log(addTwo(2,3))

//implicit return 

//const addThree = (a,b,c)=> a+b+c
const addThree = (a,b,c) => (a+b+c) // when parantheses are used no need to write return 
console.log(addThree(2,3,4))

//returning objects - wrap in parantheses first
const myObject = ()=> ({name : "tanujag"})
console.log(myObject())


