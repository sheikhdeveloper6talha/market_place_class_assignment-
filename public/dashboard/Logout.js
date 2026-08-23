import createToken from "../token.js";



export const Logout = async ()=>{
    try {
    let token = await createToken()
    console.log(token);
    
    let api  = await fetch(`http://localhost:8000/api/logout`,{
        method : "GET",
            headers : {
                "Content-type" : "application/json",
                autherization : token ? token : ""
            }
    }) 
localStorage.removeItem("token")
} catch (error) {
    console.log(error.message);
    
}
}