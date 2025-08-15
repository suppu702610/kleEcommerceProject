
// // object

// let person = {
//   name:"Rahul",
//   age:25,
//   favColor:"white",
//   isTeacher:true
// }

// console.log(person)
// console.log(person.age);
// console.log(person["favColor"]);

// // update in object
// person.name = "Rahul Prajapati";
// console.log(person);

// // add property
// person.address = "Delhi";
// console.log(person);

// // delete
// delete person.age;
// console.log(person)


// advance topic -> method

let marks = {
    dbms: 70,
    web: 80,
    python: 50,
    details: function (){
        let total = this.dbms + this.web + this.python
        return(`my total marks is ${total}`)
    }
}

console.log(marks.details())