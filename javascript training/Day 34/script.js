// Swal.fire({
//     icon: 'info', // warning, error, success, info, question
//     title: 'are you sure',
//     text: 'No title here',
//     input:'text',
//     inputPlaceholder:"Enter your name here",
// }
// )
// .then((res)=>{
//     if(res.isConfirmed && res.value){
//         Swal.fire({
//             icon:"info",
//             text:`HELLO ${res.value}`
//         })
//     } else if(res.isDismissed){
//         Swal.fire({
//             icon:"warning",
//             text:'operation Aborted'
//         })
//     }
// })


 Swal.fire({
    icon: 'info', // warning, error, success, info, question
    title: 'enter your age',
    // text: 'No title here',
    input:'text',
    inputPlaceholder:"Enter your age",
})
.then((age)=>{
    if(age.value<18){
        Swal.fire({
            icon:"warning",
            text:"you cannot vote you are minor",
        })
    } else if(age.value>17 && age.value<60){
        Swal.fire({
            icon:"success",
            text:"you can vote",
        })
    } else if(age.value>60){
        Swal.fire({
            icon:"warning",
            text:"you cannot vote. you are more than 60",
        })
    }
})


