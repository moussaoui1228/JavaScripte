//here we creat the elements
let container = document.createElement('div') ;
let head = document.createElement('h1') ;
let parag = document.createElement('p') ;

//here we creat the content inside the elements
let content = document.createTextNode('paragraph one') ;
let greeting = document.createTextNode('hello javascripte') ;

parag.appendChild(content);
head.appendChild(greeting);
container.appendChild(head); //make head inside the container
container.appendChild(parag);//make parag inside the container
container.style.background = 'red' ;
container.style.color = 'white' ;
container.style.textAlign = 'center' ;
console.log(container) ;
document.body.appendChild(container) ;
