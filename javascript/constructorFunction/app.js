
// constructor function

// function Person(){
//     this.name = "rahul";
//     this.favcolor = "white";
//     this.age = 26;
// }

// let user = new Person();
// console.log(user);

// custom constructor function
function Person(naam,color,umar){
    this.name = naam;
    this.favcolor = color;
    this.age = umar;
}

let user = new Person("rahul","white",26);
console.log(user);