//document.write("hello world") ;
//console.log("hello world !") ; 
//window.alert("sarah !");


let name = "sarah "
let age = 20 ;

console.log (`hello my name is ${name} and my age is ${age} years old `) ;

//operations
let x = 5 ;
let y = 2 ;

console.log(x ** y) ; //5 power 2
console.log(parseInt('sarah 4')) ;


// Zakah project 

//let zakah = window.prompt() ;
//console.log( zakah * 0.025 + " da") ;

//Number to String
console.log(typeof String(x)) ;
console.log(typeof 7..toString()) ;
console.log(typeof (7).toString()) ;

//Strings
console.log(name.repeat(2));
console.log(name.length) ;
console.log(name.charAt(10)) ; //get nothing
console.log (name[10]) ;  //get undefined
console.log(name.indexOf('a' , 2)); //the second a not the first one
console.log(name.slice(0,2)) ; 
console.log(name.split('s')) ;

//arrays 
//let names = ['ali' , 'ahmed' , 'mazen'] ;
//nested array (matrix)
//let matrix = [[1 ,2 , 3 ] , [4 , 5 , 6] , [7 , 8 , 9]] ;
//console.log(matrix[0][0]) ; //first element of the matrix

//let useremail = prompt("enter your email :") ;//get the data fron the user then store it in the variable
//let email = "moussaoui@gmail.com" ;
//console.log(useremail == email) ;


//switch 
//let role = prompt("enter your role :");
let role ;
switch (role) {
    case 'admin' : document.write ("creat ; update ; delete") ;
    break ;
    case "moderator" : 
    document.write ("creat ; update") ;
    break ;
    case 'editor' : 
    document.write ("update ") ;
    break ;
    default :
    document.write(`hello ${role} !`) ;
}

//for loop 
for (let i = 0 ; i < 3 ; i++ ) {
    console.log(i) ;
}


//nested loop 
let cars =["BMW" ,20 , 12 , 11 , "MERCEDES" , "TOYOTA"] ;
let models = [2020 , 2021 , 2022] ;

for(let i = 0 ; i < cars.length ; i++){
    console.log("car :" + cars[i]) ;
    for (let j = 0 ; j < models.length ; j++){
        console.log("model :" + models[j]) ;
    }
    console.log("____________") ;
}

for (let i = 0 ; i < cars.length ; i++) {

    if(typeof cars[i] == 'number'){
        continue ; //skip
    } else {
        console.log(cars[i]) ;
    }
}

//functions
function calcAge(age) {
    let result = age * 365 ; //local variable 
    return result ;
}

document.write("calculate your age in days") ;
let agee = prompt('enter you age in years :') ;
let days = calcAge(agee)  ;
document.write('\nyour age in days is :' + days) ;


//infinity of arguments
function calc ( ...arr) { // an array we do not know it's length
    let result = 0 ;
    for (let i = 0 ; i < arr.length ; i++) {
        result = result + arr[i] ;
    }
    console.log (result) ;
}
calc(1 , 2 , 3 , 1 , 1) ;

//objects

let user1 =  { 
    name : 'sarah' ,
    getName:function(){
        return `hello ${user1.name}` ; //we can use this.name 
    }
}

let user2 = Object.create(user1) ; 
console.log(user2.name) ;
user2.age = 30 ;
console.log(user2.getName()) ;
console.log(user2) ;

 
//DOM 
let head = document.querySelector('h1') ;
head.style.color = 'red' ;
console.log(head) ;