let btn = document.getElementById('btn') ;
let input = document.getElementById('text') ;

function hello() {
    console.log('hello sarah world') ;
}

btn.onmouseup = hello ;
btn.onmousedown = hello ;
btn.onmouseover = hello ;
btn.onmouseout = hello ;
btn.onmousemove= hello ;


//keyboard events

input.onkeyup = hello ;
input.onkeydown = hello ;

input.onfocus = function(){
    this.style.border = 'red 5px solid' ;
} ;

input.onblur= function(){
    this.style.border = 'green 5px solid' ;
} ;


onload = function() {
    document.body.style.background  = 'blue' ;
}
 