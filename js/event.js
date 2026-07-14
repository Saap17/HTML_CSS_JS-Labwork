// function task(params){
//     alert("from the external file"
//     )

// }

// let heading= document.getElementById('h1')


// heading.addEventListener('click', ()=>{
//     heading.textContent= 'Bye';
//     heading.style.color='purple'
// }
// )

let boc =document.getElementById('box')
let btn = document.getElementById('btn')

let iscolor =true;

btn.addEventListener('click', ()=>{
    if(iscolor){
        box.style.backgroundColor="hotpink";
        btn.style.backgroundColor="rgb(177, 187, 243)";
    }
    else{
        btn.style.backgroundColor="hotpink";
        box.style.backgroundColor="rgb(177, 187, 243)";
    }

    
    iscolor = !iscolor
})