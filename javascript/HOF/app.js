
// // hof

// function A(B){
//     console.log("i am inside function A")
//     B();
// }

// // function B(){
// //     console.log("i am inside function B")
// // }

// // A(B)

// A(function B(){
//     console.log("i am inside function B")
// })



// case2
function A(){
    console.log("i am function A")

    function B(){
        console.log("i am function B")
    }

    return B;
}

let ans = A();
console.log(ans());