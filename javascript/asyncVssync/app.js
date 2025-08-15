
// synchronous

// console.log('start');
// console.log('middle');
// console.log('end');

// asynchronous
// console.log('start');

// setTimeout(()=>{
//     console.log('middle run after 4sec')
// },4000)

// setTimeout(()=>{
//     console.log('middle run after 2sec')
// },2000)

// console.log('end');




// setInterval
// let timer = 0;
// let ID = setInterval(()=>{
//     timer++;
//     console.log(`timer: ${timer}`)
//     if(timer == 10){
//         clearInterval(ID)
//     }
// },1000)



// promise

// let p1 = new Promise((resolve,reject)=>{
//     console.log("i am promissing");
//     setTimeout(()=>{
//         let data = "hii this is your data";
//         let err = "sorry i am not having your data";
//         // resolve(data);
//         reject(err)
//     },4000)
// })

// p1.then((data)=>{
//     console.log(data);
// }).catch((err)=>{
//     console.log(err)
// })


// async-await

async function movieData(){

    try{
     let response = fetch(" https://api.tvmaze.com/search/shows?q=girls");
    //  console.log(response);
    let data = await response.json();
    console.log(data);
    }catch(error){
        console.log(error)
    }
}

movieData()