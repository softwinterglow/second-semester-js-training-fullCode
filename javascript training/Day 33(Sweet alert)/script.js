// Swal.fire({
//     icon: 'error', // warning, error, success, info, question
//     title: 'are you sure?',
//     text: 'You won\t be able to recover this!',
// }
// )

// Swal.fire({
//     icon: 'question', // warning, error, success, info, question
//     title: 'are you a human',
//     text: 'You won\t be able to recover this!',
// }
// )

// let userAge =document.getElementById('userAge')

// function checkAge(){
// let age = userAge.value; 

// if(age>100){
//     Swal.fire({
//     icon: 'success', // warning, error, success, info, question
//     title: `congralutaion! you are ${age} years old`,
//     text: `you can vote`,
//  
// }
// );
// }else{
//     Swal.fire({
//     icon: 'warning', // warning, error, success, info, question
//     title: `sorry you are ${age} year old`,
//     text: `you cannot votee`,
// }
// )
// }
// }



// Swal.fire({
//     icon: 'error', // warning, error, success, info, question
//     title: 'are you a human',
//     text: 'lorem v10',
//     confirmButtonText:'yes, do it',
//     draggable:true,
//     showCancelButton:true,
//     footer:'<a href="https://youtu.be/jSPpbOGnFgk?si=o_DAYAtTIeq5mBTH" target=_blank> CHECK OUT MORE </a>'
// }
// )


// function showImage(){
//     Swal.fire({
//     imageUrl:"https://imgs.search.brave.com/oeV4y_8L1N7tzUx9tSh2gJ18TXrU_q90XxSlNP1SZAg/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9wZWRy/aS1iZC5jb20vc3Rv/cmFnZS8yMDI0LzA4/L1BlZHJpLTMucG5n",
//     imageHeight:200,
//     imageWidth:200,
//     imageAlt:'custom image',
//     title:'custom image',
//     confirmButtonText:'save image',
//     showCancelButton:true,
//     cancelButtonText:"cancel",
//     showCloseButton:true,
//     showDenyButton:true,
//     showButtonText:"close",
//     })
// }


// timer
// Swal.fire({
//     icon: 'question', // warning, error, success, info, question
//     title: 'are you a human',
//     text: 'You won\t be able to recover this!',
//     timer:'2000'
// }
// )

Swal.fire({
    icon:'error',
    title:'are you sure',
    text:' undefined',
    position:"top-right",
    html:`
    <h1> footballer </h1>
    <p> he is best midfilder</p>
    `,
     confirmButtonText:"yes",
     showDenyButton:true,
     denyButton:'no',
}).then((res)=>{
    if(res.isConfirmed){
        Swal.fire({
            icon:'sucess',
            title:'you are clicked',
            text:'YES',
        })
    }else{
        Swal.fire({
            icon:'error',
            title:"you clicked No",
            text:'no',
        })
    }
})




