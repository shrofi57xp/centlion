let title = document.getElementById('title');
let price = document.getElementById('price');
let texes = document.getElementById('texes');
let ads = document.getElementById('ads');
let discount = document.getElementById('discount');
let total = document.getElementById('total');
let count = document.getElementById('count');
let category = document.getElementById('category');
let create = document.getElementById('create');
let tmp;
let mood= 'creat';
function getTotal(){
    if(price.value !=''){
        
      let  result = (+price.value + +texes.value + +ads.value)
       - discount.value;
       total.innerHTML =result;
       total.style.background ='#040';
    }
    else{
        total.innerHTML ='';

        total.style.background ='#ff0000';

    }
}
let dataPro;
if(localStorage.CRUD!=null)
{
    dataPro = JSON.parse(localStorage.CRUD);
}
else{
    dataPro =[];
}


create.onclick = function(){
    let newPro = {
        title:title.value,
        price:price.value,
        texes:texes.value,
        ads:ads.value,
        discount:discount.value,
        total:total.innerHTML,
        count:count.value,
        category:category.value,
    }
    if(mood ==='create')
    {
    if(newPro.count > 1)
    {
        for(let i = 0; i<newPro.count ; i++){
            dataPro.push(newPro);

        }
    }
    else{    
    }
    }else{
        dataPro[ tmp ]= newPro;
        mood='creat'
        create.innerHTML='create'
        count.style.display='block'
    }
    dataPro.push(newPro);
    localStorage.setItem('CRUD',     JSON.stringify(dataPro)
     );
     clearData();
     showData()
    console.log(dataPro);
}


function clearData(){
title.value='';
price.value='';
texes.value='';
ads.value='';
discount.value='';
total.innerHTML='';
count.value='';
category.value='';
}


function showData(){
    let table = '';
    for(let i =0; i < dataPro.length;i++){
        table +=`
        <tr>   
        <td>${i + 1}</td>      
        <td>${dataPro[i].title}</td>
        <td>${dataPro[i].price}</td>
        <td>${dataPro[i].texes}</td>
        <td>${dataPro[i].ads}</td>
        <td>${dataPro[i].discount}</td>
        <td>${dataPro[i].total}</td>
        <td>${dataPro[i].category}</td>
        <td><button onclick="updateData(${i})">update</button></td>
        <td><button onclick="deletData( ${i} )" id="delete">delete</button></td>
    </tr>`
        

    
    }
let btnDelet =document.getElementById('deletall');
if(dataPro.length > 0){
    btnDelet.innerHTML =`
    <button onclick="deletAll()">delet all( ${dataPro.length})</button>
    `;
    
}else{
    btnDelet.innerHTML='';
}
    document.getElementById('tbody').innerHTML=table;
}
showData();




function deletData(i)
{
    dataPro.splice(i,1)
    localStorage.CRUD = JSON.stringify(dataPro); 
    showData();
}

function deletAll(){
    localStorage.clear();
    dataPro.splice(0);
    showData();
}
function updateData(i){
    title.value= dataPro[i].title
    price.value= dataPro[i].price
    texes.value= dataPro[i].texes
    ads.value= dataPro[i].ads
    discount.value=dataPro[i].discount
    category.value= dataPro[i].category
    
    create.innerHTML='update'
 count.style.display ='none' 
 mood ='update'
 total.style.background='#ff0000'
 tmp =i;
 scroll({top:0 , behavior:"smooth"})  
 getTotal()
 showData();
 
}
let searchmood = 'title';
function searchData(id) {
    if(id === 'searchTitle')
    {searchmood = 'title'}else
    {
        searchmood = 'category'
    }
    console.log(id)
    
}