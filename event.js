let btn = document.getElementById('btn') ;

function hello() {
    document.body.style.background = 'red' ;
}

btn.onclick = hello ; //this allows one event at a time

btn.addEventListener('click' , function() {
    document.body.style.background = 'red' ;
    document.body.style.border = 'green solid 5px' ;
} ) ;

btn.addEventListener('click' , function() {
    btn.style.color = 'white' ;
}) ;

btn.addEventListener ('click' , function() {
    btn.style.background= "blue" ;
}) ;

btn.addEventListener ('click' , function() {
    btn.style.width= "100%" ;
    btn.style.height= "400px" ;
    btn.style.fontSize = '100px' ;
}) ;