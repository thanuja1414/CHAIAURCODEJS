//constructor 
//Object.create


//object literals 

const mySym = Symbol("key1")

//empty object
const myObj = {}
console.log(myObj)


const jsUser={
    name : "tanuja",
    "fullName" : "tanujagatakala", // doesnt allow the . notification
    age : 22,
    location : "jaipur",
    email : "tan@google.com",
    isLoggedIn : true,
    lastLoginDays : ["monday","tuesday"],
    [mySym] : "mykey1"
}
console.log(jsUser.email)
console.log(jsUser["email"]) // here we should include "" for the string because the keys are tracked as strings internally. ex : "email" : "tan@google.com" 
console.log(jsUser.fullName)
console.log(jsUser["fullName"])
//console.log(jsUser."fullName")
console.log(jsUser[mySym])

jsUser.email = "tan@gmail.com"
//Object.freeze(jsUser) // doesnt allow changes to take place in the object
jsUser.email = "tan@gpt.com"
console.log(jsUser)

jsUser.greeting = function(){
    console.log("hi")
}
jsUser.greeting()
console.log(jsUser.greeting) // prints function reference

jsUser.greetingTwo = function(){
    console.log(`hello user , ${this.name}`)
}
jsUser.greetingTwo()
