// async function getAllData(){
//     try{
//        let res= await fetch("http://localhost:3000/user",{
//         method:"GET"
//     })
//     let jsonres=await res.json()
//     console.log(jsonres)
// }
//     catch(error){
//         console.log(error)
//     }
// }

// getAllData()


//to find single user info this is the given method we are using
// let getsingledata= async () =>{
//     try{
//         let res=awaitfetch("http://localhost:3000/user/2");
//         let jsonres=await res.json();
//         console.log(jsonres);
//     }
//     catch(error)
// {
//         console.log(error);
// }}


// getsingledata();


//how to send data to backend and adding data 
// to backend we are using post method


// let  adddata=async ()=>{
//     try{
//        let res=await fetch("http://localhost:3000/user",{
// method:"POST",
// headers:{
// "Content-Type":"application/json"
// },
// body:JSON.stringify({
    
//     "id": 4,
//     "name": "win",
//     "city": "bcm"

//         })
//     })
// if(res.ok){

//     console.log("data added successfully");
// }
// } catch(error){
//     console.log(error);
// }
//     }


//     adddata()
//------------------------------------------------------

function updatedata(){
    try{

        fetch("http://localhost:3000/user/4",
            {
            method:"PUT",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({
                "id": 7,
                "name": "winner",
                "city": "pvc"
            })
        })
    }
}catch(error){
    console.log(error);
}