const myObj = new Object()
console.log(myObj)

const instaUser = new Object()
instaUser.id = 12345
instaUser.name = "tan"
instaUser.mail = "tan@gmail.com"
console.log(instaUser)

const regularUser = {
    email : "tan@gmail.com",
    fullName:{
        firstName : "gatakala",
        lastName : "tanuja"
    }
}
console.log(regularUser.fullName.firstName)

const obj1 = { 1:"a",2:"b"}
const obj2 = {3:"c",4:"d"}
const obj3 = Object.assign({}, obj1,obj2) // target : {} ,  sources : obj1,obj2
console.log(obj3)

const obj4 = {...obj1,...obj2}
console.log(obj4)

console.log(Object.keys(instaUser))
console.log(Object.values(instaUser))

console.log(Object.entries(instaUser))
console.log(instaUser.hasOwnProperty("mail"))


//object destructuring
const course ={
    name : "js",
    price : 999,
    courseInstructor : "tan"
}
//extracting courseInstructor
const {courseInstructor : instructor} = course // shorten the courseInstructor with instructor
console.log(instructor)