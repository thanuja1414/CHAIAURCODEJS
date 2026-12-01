function sayMyName(){
    console.log("t")
    console.log("a")
    console.log("n")
    console.log("u")
}
sayMyName()

//sayMyName - reference
//sayMyName() - execution

function sum(num1,num2){
    // console.log(num1+num2);
    return num1+num2
}
const result = sum(2,3) //5
console.log("result:",result)
sum(2,"3") //23
sum(2,null) //2

function loginUserMessage(username = "sam"){ // to avoid undefined cases completely write a default name
    if(username===undefined){ // if(!username)
        console.log("please enter username")
        return
    }
    return `welcome  ${username}!`
}
const message = loginUserMessage() //if nothing written in parantheses then "undefined"
console.log(message)

//console.log(loginUserMessage("tanu"))


function calculateCartPrice(...num){
    return num
}

function calculateCartPrice2(val1,val2,...num){
    return num
}
console.log(calculateCartPrice(200,300,500,1000)) // prints an array of prices
console.log(calculateCartPrice2(200,300,500,1000)) // prints an array of prices except 200 and 300

//passing objects to functions
const user={
    name:"tan",
    price:80
}

function handleObject(anyObject){
    console.log(`username is ${anyObject.name} and price is ${anyObject.price}`)
}
handleObject(user)
handleObject({
    name:"sam",
    price:70
})

//passing arrays

const arr = [10,20,30,40]
function returnNum(getArray){
    return getArray[0]
}
console.log(returnNum(arr))
console.log(returnNum([30,40,50]))
