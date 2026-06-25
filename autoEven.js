let text = document.getElementById('text') ;
let btn = document.getElementById('btn') ;



window.onload = function() {
    btn.click() ;
    text.focus() ;
}

text.oncontextmenu = function() {
    text.blur() ;
}
btn.onclick = function() {
    btn.style.background = 'rgb(141, 89, 247)' ;
}