let names = ['Paris' , 'NewYork' , 'Qatar' , 'Dubai'] ; 
let prices = ['12M $' , '15M $', '90M $ ' , '70M $'] ;

let container = document.createElement("div") ;
document.body.appendChild(container) ;
document.body.style.background = "#0e0b0b" ;

function element (Name , Price) {

    //we creat the elements
    let card = document.createElement('div') ;
    let title =  document.createElement('h2') ;
    let price = document.createElement('p') ;
    let img = document.createElement('img') ;

    //we creat the content
    let name = document.createTextNode(Name) ;
    let priceInfo = document.createTextNode(Price) ;
    img.src = 'img.jpg' ;

    //styling
    card.style.width = '300px' ;
    card.style.textAlign = 'center' ;
    img.style.width = '100%' ;
    card.style.background = '#6d4b01' ;
    card.style.padding = '20px' ;
    card.style.margin = '5px' ;
    card.style.display = 'inline-block' ;



    //contanet inside the elements
    title.appendChild(name) ;
    price.appendChild(priceInfo) ;

    //elements inside the container
    card.appendChild(title) ;
    card.appendChild(price) ;
    card.appendChild(img) ;

    container.appendChild(card) ;

}

for (let j = 0 ; j <= 5; j++) {

    for (let i = 0 ; i <= names.length -1 ; i++) {
        element(names[i] , prices[i] ) ;
    }
}