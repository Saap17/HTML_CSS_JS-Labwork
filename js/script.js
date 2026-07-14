// console.log("first")
// console.log("second")
// console.log("Finish")


// // // SetTimeOut
// console.log("first")
// setTimeout(() => {
//     console.log("second")

// },  3000)
// console.log("Finish")


// // SetInterval
// console.log("First")
// setInterval(() => {
//     console.log("executes again and again")

// }, 1000)
// console.log("Finish")


// // ClearInterval
// let countNumber = setInterval(() =>{
//     console.log("Count:", count++)

//     if (count >= 5){
//         clearInterval(countNumber)
//         console.log("Done")
//     }
// },  2000)


// // Promises
// let ans="yes"
// let myPromise = new Promise((resolve, reject)=>{
//     if (ans=="yes"){
//         resolve("She said yes")
//     }else{
//         reject("She said no")
//     }
// })
// console.log(myPromise)
// myPromise.then((value)=>console.log(value)).catch((error)=> console.log(error)).finally(()=>{
//     console.log("finally block")
// })

// write a promise program that checks the individual eligible for vote or not




// async function fetchingData(){
//     let data = await fetch("https://fakestoreapi.com/products/1")
//     let res = await data.json();
//     console.log(res)

// }
// fetchingData()


// async function name(params) {
//     console.log("hello")
// }
// console.log(name())

 
// console.log(window)
// prompt is use to take input from user 
// let age = prompt("Enter your age")
// console.log(age)

// // confirm is use to accept or reject the pop up
// let ans =confirm("Are you sure to deleting this file")
// console.log(ans)

// // alert is used to give alert msg to an page 
// let msg=alert("Time is up")
// console.log(msg)

// DOM  --- DOCUMENT OBJECT MODEL
// console.log(document)
// console.log(document.body)
// console.log(document.all)
// console.log()

// document.getElementById()
// let box =getElementById('container')
// console.log(box)

// box.style.height="200px";
// box.style.width="200px";
// box.style.backgroundColor="red";

// let ans=document.getElementsByClassName('heading')
// console.log(ans)

// let box = document.querySelector('#container')
// console.log(box)

// let ed =document.querySelector('.heading')
// console.log(ed)

// let h1 =document.querySelectorAll('.heading')
// console.log(h1)


// let container = document.getElementById('container')
// console.log(container)

// //! TEXTCONTENT
// container.textContent="Hello World"

// //! innerHTML

// let container= document.getElementById('container')
// container.innerHTML= '<h1>Hello World </h1>'

//! createElement

// let li =document.createElement('li')
// console.log(li)
// li.textContent="Apple"

// //! Applechild
// // document.appendChild()

// let ul =document.getElementById('list')
// ul.appendChild(li)


