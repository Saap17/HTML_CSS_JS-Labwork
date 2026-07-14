//!ES6 concept

//! default parameter
// function add(a=3,b=4){
//     return a+b
    
// }
// console.log(add()) //we can add values in add parenthesis if we adding values it will take only that values

//!Spread Operator

//Spread Operator with array

// let arr=[1,2,3,4]
// console.log(arr)

// let arr2=arr;
// console.log(arr2)
// arr[2]=2.5;
// console.log(arr2)


// let arr2=[...arr]
// console.log(arr2)
// arr2[2]=2.5;
// console.log(arr2)
// console.log(arr)

//&Spread operator with object 

// let student1={
//     name: "Ram",
//     age:25,
// }

// console.log(student1)


// let student2=student1;
// console.log(student1)
// student2name="sham"
// console.log(student2)
// console.log(student1)

// let student2={...student1}
// console.log(student2)
// student2.name="sham"


// function addition(...a){
//     return a.reduce((x,y)=>{
//         return x+y
//     })
// }
// console.log((3,4,5,6,7,8))


//rest parameter={
//return type of rest parameter = array 
//it represents all the rest parameters
//if there are so many values and single parameter then use rest parameter
//}

// spread parameter =sprecd the values 
// rest parameter = rest collect the values


//destructuring

// array ke ander obj dalke distructure

// let num=[20,30,40,50,30]
// // console.log(num[1])

// let [a,b,c,d]= num;
// console.log(a)
// console.log(b)
// console.log(c)

// let obj={
//     name:"Rob",
//     age:25,
//     isMarried:false,
//     address:{
//         city:"Belapur"
//     }
// }


// console.log(obj)
// console.log(obj.name)
// console.log(obj.age)
// console.log(obj.address.city)


// let{name,age,isMarried,address:{city}}= obj
// console.log(name)
// console.log(age)



// console.log(this)
 
// function task(){
//     console.log(this)
// }
// task() 
//----it returns window object


// let arr = ()=> {
//     console.log(this)
// }
// arr()
//----it returns window object



let name= "Supriya"

let student={
    name:"Robert",
    age:25,
    address: function(){
        console.log(this.name) //it will return rob name inside the block using this keyword
        console.log(name)
        // return this;
        
    },
    city:()=>{
        return this
    }
}
console.log(student.name)
console.log(student.address())
console.log(student.city())