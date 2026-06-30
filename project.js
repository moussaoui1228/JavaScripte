let title = document.getElementById('title') ;
let price  = document.getElementById('price') ;
let taxes  = document.getElementById('taxes') ;
let ads  = document.getElementById('ads') ;
let discount  = document.getElementById('discount') ;
let total  = document.getElementById('total') ;
let count  = document.getElementById('count') ;
let category  = document.getElementById('category') ;
let creat  = document.getElementById('creat') ;
let mood = 'create' ;
let tem ;

//get the total
function getTotale() {
    if(price.value != ''){

    let result  = (+price.value + +taxes.value + +ads.value) - +discount.value ;
    total.innerHTML = result ;
    total.style.background = 'rgb(0, 121, 40)' ;
    }else {
    total.style.background = 'rgb(109, 0, 0)' ;
    }
}

//creat a product and save in the localstorage
let product;

if(localStorage.product != null) {
    product = JSON.parse(localStorage.product) ;
}else {
    product = [] ;
}

creat.onclick = function() {
    let newPro = {
        title:title.value.toLowerCase(),
        price:price.value ,
        taxes:taxes.value ,
        ads:ads.value ,
        discount:discount.value ,
        total:total.innerHTML , 
        count:count.value ,
        category : category.value.toLowerCase(),
    }

    if(title.value != '' && price.value != '' && category.value != '' && count.value < 100){
            if(mood === 'create')
    {
                if(count.value > 1)
                {
                for (let j = 0 ; j < count.value ; j++){
                    product.push(newPro) ;   
                    }
                }else{
                    product.push(newPro) ;   
                } 
            clearData() ;
   
    }else {
         product[tem] = newPro ;
         mood='create' ;
         creat.innerHTML ='creat' ;
         count.style.display = 'block' ;
         clearData() ;
    }
    }



    localStorage.setItem('product' , JSON.stringify(product)) ;
    showData();
    getTotale();
}

//clear the input
function clearData() {
    title.value = '' ;
    price.value = '' ;
    taxes.value = '' ;
    ads.value = '' ;
    discount.value = '' ;
    total.innerHTML = '' ;
    count.value = '' ;
    category.value = '' ;

}

//read  
function showData() {
    let table ='' ;
    for(let i = 0 ; i < product.length ; i++) {
        table = table + `       
                 <tr>
                    <td>${i + 1}</td>
                    <td>${product[i].title}</td>
                    <td>${product[i].price}</td>
                    <td>${product[i].taxes}</td>
                    <td>${product[i].ads}</td>
                    <td>${product[i].discount}</td>
                    <td>${product[i].total}</td>
                    <td>${product[i].category}</td>
                    <td><button onclick='updateData(${i})' id="update">update</button></td>
                    <td><button onclick='deleteData(${i})' id="delete">delete</button></td>
                </tr>`
    }
document.getElementById('tbody').innerHTML = table ;

let btnDeleteAll = document.getElementById('deleteAll') ;

        if(product.length > 0){
            btnDeleteAll.innerHTML = `
            <button onclick="deleteAll()">delete All(${product.length})</button>
            `
        }else{
            btnDeleteAll.innerHTML = '' ;
        }
}
showData() ; //so it shows the table always 



//delete
function deleteData(i) {
    product.splice(i,1) ;
    localStorage.product = JSON.stringify(product) ;
    showData() ;
}

//delete all
function deleteAll() {
    localStorage.clear() ;
    product.splice(0) ; //from the 0 until the end of the array
    showData() ;
}


//update
function updateData(i) {
    title.value = product[i].title ;
    price.value = product[i].price ;
    taxes.value = product[i].taxes ;
    ads.value = product[i].ads ;
    discount.value = product[i].discount ;
    category.value = product[i].category ;
    getTotale() ;
    count.style.display ='none' ;
    creat.innerHTML = 'update' ;
    mood = 'update' ;
    tem = i ;
    scroll({
        top : 0 ,
        behavior : 'smooth' ,
    })
}

//search
let searchMood ='title' ;

function getSearchMood(id) {

    let search = document.getElementById('search') ;

    if (id == 'searchtitle') {
        searchMood ='title' ;

    }else {
         searchMood ='category' ;
    }
    search.placeholder = 'Search By ' + searchMood ;
    search.focus() ; 
    search.value = '' ;
    showData() ;
}


function searchData(value) {
    let table ='' ;
    for (let i = 0 ; i < product.length ; i++){
        if (searchMood == 'title'){
            if(product[i].title.includes(value.toLowerCase())){
            table = table + `       
                 <tr>
                    <td>${i}</td>
                    <td>${product[i].title}</td>
                    <td>${product[i].price}</td>
                    <td>${product[i].taxes}</td>
                    <td>${product[i].ads}</td>
                    <td>${product[i].discount}</td>
                    <td>${product[i].total}</td>
                    <td>${product[i].category}</td>
                    <td><button onclick='updateData(${i})' id="update">update</button></td>
                    <td><button onclick='deleteData(${i})' id="delete">delete</button></td>
                </tr>`
            }
        }else{
            if(product[i].category.includes(value.toLowerCase())){
            table = table + `       
                 <tr>
                    <td>${i}</td>
                    <td>${product[i].title}</td>
                    <td>${product[i].price}</td>
                    <td>${product[i].taxes}</td>
                    <td>${product[i].ads}</td>
                    <td>${product[i].discount}</td>
                    <td>${product[i].total}</td>
                    <td>${product[i].category}</td>
                    <td><button onclick='updateData(${i})' id="update">update</button></td>
                    <td><button onclick='deleteData(${i})' id="delete">delete</button></td>
                </tr>`
            }
    }
}
document.getElementById('tbody').innerHTML = table ;

}

//clean data
  // entering the title the price and hte category are obligatoire 
  //not cleaning the data until th eproduct is created 