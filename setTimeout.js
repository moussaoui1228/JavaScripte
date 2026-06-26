let hello = setTimeout(function() {
    console.log('hello') ;
} , 3000) ;

clearTimeout(hello) ; //stops it 

let i = 0 ;
let test = setInterval(() => {
    console.log(i++) ;
    if (i == 4 ) {
        clearInterval(test) ;
    }
}, 1000);
