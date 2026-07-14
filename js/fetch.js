async function fetchingData(){
    let data=await fetch("https://fakestoreapi.com/products/11")
    let res =await data.json
    console.log(res)

}
fetchingData()