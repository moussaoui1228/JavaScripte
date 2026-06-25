let hello = document.getElementById('hello') ;
console.log(hello) ;

hello.onclick = function() {
    hello.classList.toggle("name") ;
}

//hello.oncontextmenu = function() { // works with write click 
    hello.classList.remove("name") ;
//}

