
// loops

// for loop

let arr = [2,4,6,8,10];
// for(let i = 1;i<=arr.length;i++){
//     console.log(i*2);
// }

// for-of
// for(let i of arr){
//     console.log(i*2)
// }

// for in
let obj = {
    name: "rahul",
    age:26,
    favcolor:"black",
    address:"delhi"
}

for(let i in obj){
    // console.log(i);
    // console.log(obj.i)
    console.log(obj[i])
}