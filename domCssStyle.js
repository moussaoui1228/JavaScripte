let container = document.getElementById('container') ;

container.innerText = 'hello world' ; 
console.log(container) ;

container.style.backgroundColor = "red " ;
container.style.color = "white" ;
container.style.fontSize = "20px" ;
container.style.padding = "10px" ;
container.style.textAlign = "center" ;

container.style.removeProperty('color') ; // remove the white color
container.style.setProperty('color' , 'blue') ;
