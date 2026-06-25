let open = document.getElementById('open') ;
let close = document.getElementById('close') ;
let container = document.querySelector('.container') ;

close.onclick = function() {
    close.classList.toggle("hide") ;
    container.classList.toggle("hide") ;
    open.classList.remove('hide') ;
}

open.onclick = function() {
    open.classList.toggle("hide") ;
    close.classList.toggle("hide") ;
    container.classList.toggle("hide") ;
    container.style.margin = '0px' ;

}