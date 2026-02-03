class Person {
    PersonName;
    PersonAddress;
    PersonPhone;


constructor(PersonName,PersonAddress,PersonPhone){
    this.PersonAddress = PersonAddress;
    this.PersonName= PersonName;
    this.PersonPhone=PersonPhone;
}

dance(){
    console.log(`${this.PersonName}Danced`);
   
}
walk(){
    console.log(`${this.PersonName}walked`);
}
}

const personFirst = new person('Alex','Nepal','9867898');
const personSecond = new person('Bishal','india','628239' );
personSecond.dance();
personFirst.dance();


console.log(personFirst.PersonName);
console.log(personSecond.PersonAddress);
personFirst.dance();
personSecond.dance();



// ENCAPSULATION
// ABSTRACTION 
// POLYMORPHISM -> DOGLA
// INHERITENCE 



// ENCAPSULATION
class Engine{
    engineNumber;
    EngineRPM;

    constructor(engineNumber,EngineRPM){
        this.engineNumber = engineNumber;
        this.EngineRPM = EngineRPM;
    }
  getEnginerNumber(){
    return this.engineNumber;
  }

}


const Engine =new Engine('m37823','87');
console.log(Engine.getEnginerNumber());









// Creat class Animal
// Include public property color, hasfur and breed
// Include private Property heart lungs
// Include method getAnimaldetails() that prints public property in nicer format
// Include BREATHE and PUMP method, use private Property Heart And Lungs for that 

class Animal {
    color;
    hasfur;
    breed;
    #heart;
    #lungs;


    constructor(color,hasfur,breed,heart,lungs){
        this.color=color;
        this.hasfur=hasfur;
        this.breed=breed;
        this.#heart=heart;
        this.#lungs=lungs;


    }
 getAnimalDetails(){
    return(`the animal color is ${this.color} and ${this.hasfur}is color ${this.breed}`)
 }

 getHeart(){
    return this.#heart;
 }
 getlungs(){
    return this.#lungs;
 }
    }
let animal1=new animal('red','Blue','Green','yellow','Breath');
let animal2 = new animal('Breath','Lungs',);
