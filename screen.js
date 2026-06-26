console.log (screen.width) ;
console.log (screen.height) ;
console.log (screen.availWidth) ;
console.log (screen.availHeight) ;
console.log (screen.colorDepth) ;
console.log (screen.pixelDepth) ;
console.log (screen.orientation.type) ; //الشاشة مفتوحة بالعرض

//the location object
//location.assign("https://github.com/") ;


//localeStorage and the sessionStorage

//add in localStorage 
localStorage.setItem("name" , "sarah") ;

//read data from the local storage 
console.log(localStorage.getItem('name') ) ;
console.log(localStorage.key(0)) ;

//remove data by it key 
localStorage.removeItem('name' ) ;

//colors project

if (localStorage.length > 0 ) {
    document.body.style.background = localStorage.getItem('color') ;
}

function setColor(color) {
    localStorage.setItem('color' , color ) ; //i store it the localestorage 
    document.body.style.background = color ;
}