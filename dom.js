sec=document.getElementById('sec')
prix=document.createElement('div')
prix.className='prix'
prix.innerText=0 
sec.appendChild(prix)

var p=document.getElementsByTagName('p')
 var total=Number(prix.innerText)
var plus= document.querySelectorAll('.plus')
for(let i=0;i<plus.length;i++) {
    plus[i].addEventListener("click",function(){
        plus[i].nextElementSibling.innerText ++; 
       
        total+= Number(p[i].innerText)
        prix.innerText=total;
    })
}
var moins=document.querySelectorAll('.moins') 
for(let i=0;i<moins.length;i++) {
    moins[i].addEventListener("click",function() {
    if( moins[i].previousElementSibling.innerText >0 ) {moins[i].previousElementSibling.innerText -- ; 
        total-=Number(p[i].innerText); prix.innerText=total}
    })
}
var poub= document.getElementsByClassName('fa-solid fa-trash-can-arrow-up')
console.log(poub) 
for (let i = 0; i < poub.length; i++) {
  poub[i].addEventListener("click", function () {
      var article=poub[i].parentElement.parentElement;
      var span=article.querySelector('span');
      var qt=Number(span.innerText)
      var prixar=Number(p[i].innerText)
      var supp=qt*prixar
      total-=supp;
      prix.innerText=total;
      article.remove()
  });
}


var coeur=document.getElementsByClassName('fa-solid fa-heart-circle-check')
// for( let i=0;i<coeur.length;i++) { 
//     coeur[i].addEventListener("click",function() { 
//         coeur[i].style.color='red'
//     })
// }
for(let i=0;i<coeur.length;i++) {
    coeur[i].addEventListener("click",function(){
        if(coeur[i].style.color==='black'){ coeur[i].style.color='red'}
        else{coeur[i].style.color='black'}
    })
}




