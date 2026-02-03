// use any one free api from web
// USE FETCH TO FETCH JSON DATA
// IERATATE OVER ALL ITEMS
// PRINT ELEMENTS IN CONSOLE

// --------------------------------------------------------
// fetch('https://jsonplaceholder.typicode.com/posts')

// .then((res)=>{
//     return res.json();
// })
// .then((data)=>{
//  data.map((eachElement)=>{
//    console.log(`${eachElement.title}${eachElement.userId}`)
//  })

    
    // console.log(data) // this is the actual json data
// })

// OBJECT ORIENTED PROGRAMMING
// CLASS -> STAMP/BLUEPRINT/TEMPLATE

class person{
    name ;
    address;
    phoneNo;

 // constructor -> to take parameter for class/ template
constructor(name, address, phoneNo){
    this.name =name;
    this.address= address;
    this.phoneNo= phoneNo;
}
}

let person1 = new person('eren','japan','977123')
let person2 = new person('mikasa','korea','980765')
console.log(person1)
console.log(person2)



