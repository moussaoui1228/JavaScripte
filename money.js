
let euros = document.createElement('input') ;
let dinars = document.createElement('input') ;

euros.placeholder ='EUR' ;
dinars.placeholder = 'DZD' ;
euros.id = 'dollar' ;

document.body.appendChild(euros) ;  
document.body.appendChild(dinars) ;

euros.onkeyup = function(){
    dinars.value = euros.value * 157 ;
}

dinars.onkeyup = function() {
    euros.value = dinars.value / 157  ;
}
