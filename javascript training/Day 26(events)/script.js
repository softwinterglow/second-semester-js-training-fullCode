const heading = document.getElementsByClassName('head')[0]
heading.style.backgroundColor ="red"

// --------------------INTRO TO EVENT HANDLING AND EVENTS--------------
// CLICK, SCROLL, TYPING, HOVER, TAB CHANGE, PAGE, MOUSE CLICK/RIGHT CLICK/LEFT CLICK

const btn= document.getElementById('btn');
btn.addEventListener('click',function(){
   console.log('button is clicked')
})

heading.addEventListener('click', function(){
    heading.style.backgroundColor ="pink"
})

const change =document.getElementById('btn-clr')
const clicked =document.getElementById('click')

// clicked.addEventListener('click',function(){
//     change.style.backgroundColor ="green"
// })


let colors = ["yellow", "green", "blue", "golden", "pink"];

clicked.addEventListener('click', ()=> {
  let randomIndex = Math.trunc(Math.random() * colors.length);
  change.style.backgroundColor = colors[randomIndex]; // use 'change', not 'btn-clr'
});


