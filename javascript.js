console.log("Hello, World!")
console.log("This is a JavaScript file.")
console.log(10+20)
// variables 
// declaration
// let, var, const

// let studentName; //declaration
let studentName = "John Doe"
console.log(studentName)

//nodejs install 
// to run js file - open terminal - node filename.js
// node javascript.js 

//redeclaration with var
var a=6
var a=67
console.log(a)

var t=86
t = 88
console.log(t) //both are possible var

//let
//redeclaration with let
let y=67
//let =7 // will show error
console.log("value of y is",y) //not allowed
//reassignment
let u = 6
u = 8
console.log(u)

//redeclaration with const
const h=67
// const h=6767
console.log(h) //not possible
//reassignment
const i = 68
// i = 48 not possible
console.log(i)

//function scope
var globalVar= "LPU"
var global="let"
function showName(){
    //statements
    var localVar="Hello"
    console.log("say",localVar)
    console.log(globalVar)
    console.log("hello",globalVar)


}
showName()
//
//


//datatypes
//string
let student="marvin"
//number
let agree=5
let percentage =89.9
//boolean 
let isPassed = true
let result; //undefined
let address=null  //null
//object
const person={
    name:"marvin",
    age: 23,
    course:"cse"
}
let subject =["html","css","js"]
console.log(student)
console.log(percentage)
console.log(isPassed)
console.log(result)
console.log(address)
console.log(person)
console.log(subject)

// check type of data type
console.log(typeof(student))
console.log(typeof(isPassed))

//hoisting in js
console.log("value of p is",p) //hoisting
var p = 67
//only allowed i var
// const and let - error not possible
// functions
function greet()
{
    console.log("hello js")
}
greet()
greet()
greet()

// function with parameters
function greet(name){
    console.log("hello"+name)

}
greet("Marvin")
greet("AJ")
//function with return values
function add(a,b){
    return a+b
}
let results = add(60,7)
console.log(results)
// arrow function
const add2 =(a,b)=>{
    return a+b
}
console.log(add2(798,2))
// or
const add3=(a,b) => a+b
console.log(add3(798,2))

//array
let fruits =['apple','papaya','passion fruit']
console.log(fruits)
console.log(fruits[0])

//update the element of array
fruits[1]="orange"
console.log(fruits)

//insert - add the element in the array push method is to add ele in the array
fruits.push("mango")
console.log(fruits)

// delete - pop push method is to add ele the arr
fruits.pop()
console.log(fruits)

//unshift add the beggining
fruits.unshift("mango")
console.log(fruits)

//delete from beg or first side
//shift 
fruits.shift()

// index of arr check
console.log(fruits.indexOf("passion fruit"))

// filter
let marks = [23,56,7,77,,89,34,36,89]
let passed = marks.filter(mark => mark>=30)
console.log(passed)

//map
let ok = marks.map(m=>m+5)
console.log(ok)


//object
let students={
    name: "Marvin",
    rollno:56
}
console.log(students)

//access the property of obj
// template literals 
console.log(`student name is: ${students.name}`)
console.log(students.rollno)

//update the obj
students.age=56
console.log(students)

//add
