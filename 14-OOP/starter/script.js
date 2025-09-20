'use strict';
/*
const Person=function(firstName,birthYear)
{
    this.firstName=firstName;
    this.birthYear=birthYear;

    //do not create methods like this because this method will be included in all instances even when there is no need for it
    this.calcAge=function(){
        console.log(2024-this.birthYear);
    }
}

Person.prototype.calcAge=function(){
    console.log(2024-this.birthYear);
}

const suhail=new Person("Suhail",2002);
console.log(suhail);
suhail.calcAge();

const jonas=new Person('Jonas',1991);
const matilda=new Person('Matilda',2017);
console.log(jonas,matilda);
jonas.calcAge();

// console.log(suhail instanceof Person);
// const jack="";
// console.log(jack instanceof Person);

console.log(jonas.__proto__);//prototypes of jonas
console.log(jonas.__proto__===Person.prototype);//is jonas using prototype of Person
console.log(Person.prototype.isPrototypeOf(jonas));
console.log(Person.prototype.isPrototypeOf(Person));//false 

Person.prototype.species='Homo Sapiens';
console.log(jonas.species);

//check if it's their own property of prototype property
console.log(jonas.hasOwnProperty('firstName'));
console.log(jonas.hasOwnProperty('species'));
console.log(jonas.hasOwnProperty('email'));

console.log(jonas.__proto__);
console.log(jonas.__proto__.__proto__);
console.log(jonas.__proto__.__proto__.__proto__);

console.dir(Person.prototype.constructor);


const arr=[3,4,5,6,3,4,7,8,9,5,0];//new Array===[]
console.log(arr.__proto__);
console.log(arr.__proto__===Array.prototype);

console.log(arr.__proto__.__proto__);

//we can create our own prototype for builtins

Array.prototype.unique=function(){
    return [...new Set(this)];
}

console.log(arr.unique());

const h1=document.querySelector('h1');
console.dir(x=>x+1);*/


// //challenge 1
// const Car=function(make,speed)
// {
//     this.make=make;
//     this.speed=speed;
// }

// Car.prototype.accelerate=function(){
//     this.speed+=10;
//     console.log(`Accelerating.... now at speed of ${this.speed}km/h`);
// }

// Car.prototype.brake=function(){
//     this.speed-=5;
//     console.log(`Braking... now speed is ${this.speed}km/h`);
// }

// const bmw=new Car('BMW',120);
// const mercedes=new Car('Mercedes',95);


// bmw.accelerate();
// bmw.accelerate();

// bmw.brake();
// bmw.brake();

// mercedes.brake();
// mercedes.brake();
// mercedes.brake();
// mercedes.brake();
// mercedes.brake();

// mercedes.accelerate();

// const PersonCl=class{

// }

// class PersonCl{
//     constructor(fullName,birthYear){
//         this.fullName=fullName;
//         this.birthYear=birthYear;
//     }

//     calcAge(){
//         console.log(2024-this.birthYear);
//     }

//     greet(){
//         console.log(`Hey this is ${this.firstName}`);
//     }

//     get age(){
//         return 2024-this.birthYear;
//     }

//     set fullName(name){
//         //console.log(this._firstName);
//         if(name.includes(' ')) this._fullName=name;
//         else alert(`${name} is not a full name!`);
//     }

//     get fullName(){
//         return this._fullName;
//     }

//     static hey=function(){
//         console.log("hey there");
//     }
// }

// const jessica=new PersonCl('Jessica Davis',1996);
// console.log(jessica);
// //console.log(jessica.age);
// jessica.calcAge();
// //jessica._fullName="JessicaDavis";
// PersonCl.hey();
// console.log(jessica.__proto__===PersonCl.prototype);

// // PersonCl.prototype.greet=function(){
// //     console.log(`Hey ${this.firstName}`);
// // }
// jessica.greet();

const account={
    owner:'Suhail',
    movements:[200,400,30,890],

    get latest(){
        return this.movements.slice(-1).pop();
    },

    set latest(mov){
        this.movements.push(mov);
    }
}

// console.log(account.latest);
// account.latest=90;
// console.log(account.movements);


// const PersonProto={
//     calcAge(){
//         console.log(2024-this.birthYear);
//     },

//     init(firstName,birthYear){
//         this.firstName=firstName;
//         this.birthYear=birthYear;
//     }
// }

// const steven=Object.create(PersonProto);
// console.log(steven);
// steven.nam="Steven";
// steven.birthYear=2002;
// steven.calcAge();

// const sarah=Object.create(PersonProto);
// sarah.init('Sarah',1979);
// console.log(sarah);
// sarah.calcAge();


// class Cars{
//     constructor(make,speed){
//         this.make=make;
//         this.speed=speed;
//     }

//     accelerate(){
//         this.speed+=10;
//         console.log(`${this.make} is accelerating to ${this.speed}km\h`);
//     }

//     brake(){
//         this.speed-=5;
//         console.log(`${this.make} is slowing to ${this.speed}km\h`);
//     }

//     get speedUS(){
//         return this.speed/1.6;
//     }

//     set speedUS(speed){
//         this.speed=speed*1.6;
//     }
// }

// const ford=new Cars('ford',120);
// console.log(ford);
// console.log(ford.speedUS);
// ford.accelerate();
// ford.accelerate();
// ford.accelerate();

// ford.brake();
// ford.brake();
// ford.brake();

// console.log(ford.speedUS);
// ford.speedUS=50;
// console.log(ford.speed);


// const Person=function(firstName,birthYear){
//     this.firstName=firstName;
//     this.birthYear=birthYear;
// }

// Person.prototype.calcAge=function(){
//     console.log(2024-this.birthYear);
// }

// const Student=function(firstName,birthYear,course){
//     Person.call(this,firstName,birthYear);
//     this.course=course;
// }

// // Student.prototype=Person.prototype;
// Student.prototype=Object.create(Person.prototype);
// Student.prototype.constructor=Student;
// Student.prototype.introduce=function(){
//     console.log(`My name is ${this.firstName} and I study ${this.course}`);
// }

// const mike=new Student('Mike',2020,'Computer science');
// console.log(mike);
// mike.calcAge();

// console.dir(Student.prototype.constructor);


// class Cars{
//     constructor(make,speed){
//         this.make=make;
//         this.speed=speed;
//     }

//     accelerate(){
//         this.speed+=10;
//         console.log(`${this.make} is accelerating to ${this.speed}km\h`);
//     }

//     brake(){
//         this.speed-=5;
//         console.log(`${this.make} is slowing to ${this.speed}km\h`);
//     }

//     get speedUS(){
//         return this.speed/1.6;
//     }

//     set speedUS(speed){
//         this.speed=speed*1.6;
//     }
// }

// class EV{
//     constructor(make,speed,charge){
//         Cars(make,speed);
//     }
// }

// const tesla=new EV('Tesla',120,23);
// console.log(tesla);

// const Car=function(make,speed)
// {
//     this.make=make;
//     this.speed=speed;
// }

// Car.prototype.accelerate=function(){
//     this.speed+=10;
//     console.log(`Accelerating.... now at speed of ${this.speed}km/h`);
// }

// Car.prototype.brake=function(){
//     this.speed-=5;
//     console.log(`Braking... now speed is ${this.speed}km/h`);
// }

// const EV=function(make,speed,charge)
// {
//     Car.call(this,make,speed);
//     this.charge=charge;
// }

// EV.prototype=Object.create(Car.prototype);

// EV.prototype.chargeBattery=function(chargeTo){
//     this.charge=chargeTo;
// }

// EV.prototype.accelerate=function(){
//     this.speed+=20;
//     this.charge-=1;
//     console.log(`Tesla going at ${this.speed} km\h, with a charge of ${this.charge}%`);
// }

// const tesla=new EV('Tesla',120,23);
// // tesla.chargeBattery(90);
// console.log(tesla);
// tesla.accelerate();
// tesla.accelerate();
// tesla.accelerate();
// tesla.accelerate();
// tesla.accelerate();
// tesla.accelerate();
// tesla.accelerate();
// tesla.accelerate();
// tesla.accelerate();
// tesla.brake();

// class PersonCl{
//     constructor(fullName,birthYear){
//         this.fullName=fullName;
//         this.birthYear=birthYear;
//     }

//     calcAge(){
//         console.log(2024-this.birthYear);
//     }

//     greet(){
//         console.log(`Hey ${this.fullName}`);
//     }

//     get age(){
//         return 2024-this.birthYear;
//     }

//     set fullName(name){
//         if(name.includes(' '))this._fullName=name;
//         else alert(`${name} is not a full name`);
//     }

//     get fullName(){
//         return this._fullName;
//     }

//     static hey(){
//         console.log(`Hey there!`);
//     }
// }

// // const suhail=new PersonCl('Suhail khan',2002);
// // console.log(suhail.fullName);


// class StudentCl extends PersonCl{
//     constructor(fullName,birthYear,course){
//         super(fullName,birthYear);
//         this.course=course;
//     }

//     introduce ()
//     {
//         console.log(`My name is ${this.fullName} and I am ${this.age} years old`);
        
//     }

//     calcAge(){
//         console.log(`Overriding, so I am ${2025-this.birthYear} years old`);
//     }
// }

// const martha= new StudentCl("Martha Jones",2012,"CS");
// martha.introduce()
// martha.calcAge();

// const PersonProto={
//     calcAge()
//     {
//         console.log(2024-this.birthYear);
//     },

//     init(firstName,birthYear){
//         this.firstName=firstName;
//         this.birthYear=birthYear;
//     }


// }

// const StudentProto=Object.create(PersonProto);

// StudentProto.init=function(firstName,birthYear,course){
//     PersonProto.init.call(this,firstName,birthYear);
//     this.course=course;
// }

// StudentProto.introduce=function()
// {
//     console.log(`Myself ${this.firstName} and I am in this ${this.course} course`);
// }

// const jay=Object.create(StudentProto);
// jay.init("Jay",1990,"IS");
// console.log(jay);
// jay.introduce();

// class Account{
//     locale=navigator.language;
//     #movements=[];
//     #pin;
//     static num=10;
//     constructor(owner,currency,pin){
//         this.owner=owner;
//         this.currency=currency;
//         this.#pin=pin;
        
//         // this.movements=[];
//         // this.locale=navigator.language;

//         console.log(`Thanks for opening an account ${this.owner}.`);
//     }

//     getMovements(){
//         return this.#movements;
//     }

//     deposit(val){
//         this.#movements.push(val);
//         return this;
//     }

//     withdraw(val){
//         this.deposit(-val);
//         return this;
//     }

//     #approveLoan(val){
//         return true;
//     }

//     requestLoan(val){
//         if(this.#approveLoan(val)){
//             this.deposit(val);
//             console.log("loan approved");
//         }
//         return this;
//     }

//     static #test(){
//         console.log("TESt");
//     }
// }

// const acc1=new Account('Suhail','Rupee',1234);
// // acc1.#movements.push(500);
// // acc1.movements.push(-100);
// // acc1.requestLoan(9000);
// // acc1.deposit(100);
// // acc1.withdraw(500);
// // console.log(acc1);
// // console.log(acc1.pin);
// // console.log(acc1.#approveLoan(90));

// // Account.#test()
// // acc1.test();

// console.log(acc1.deposit(800));
// console.log(acc1);
// console.log(acc1.deposit(400)
//     .withdraw(300)
//     .deposit(800)
//     .deposit(100)
//     .withdraw(800)
//     .getMovements());


// console.log(acc1.num);
// console.log(Account.num)


class CarCl{

    constructor(make,speed){
        this.make=make;
        this.speed=speed;
    }

    accelerate(){
        this.speed+=10;
        console.log(`${this.make} is going at ${this.speed}km\h.`);
    }

    brake(){
        this.speed-=5;
        console.log(`${this.make} is braking at ${this.speed}km\h`);
        return this;
    }

    get speedUS(){
        return this.speed/1.6;
    }

    set speedUS(speed){
        this.speed*=1.6;
    }
}

class EVCl extends CarCl{
    #charge;
    constructor(make,speed,charge){
        super(make,speed);
        this.#charge=charge;
    }

    chargeBattery(chargeTo){
        this.#charge=chargeTo;
        return this;
    }

    accelerate(){
        this.speed+=20;
        this.#charge-=1;
        console.log(`${this.make} is going at a ${this.speed}km\h with a charge of ${this.#charge}`);
        return this;
    }
}

const car1=new EVCl('Rivian',120,23);
console.log(car1);
car1.accelerate();
car1.accelerate();
car1.accelerate();
car1.brake();

car1.accelerate()
    .accelerate()
    .accelerate()
    .brake()
    .accelerate();
console.log(car1.speedUS);