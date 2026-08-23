import createToken from "../token.js";
import { BASE_URL } from "../config.js";
const IsverifyUsers = async()=>{
try {
    let token = await createToken()
    console.log(token);
    
    let api  = await fetch(`${BASE_URL}/api/verifyUsers`,{
        method : "GET",
        headers : {
            "Content-type" : "application/json",
            autherization : token ? token : ""
        }
    }) 
    let res = await api.json()
    console.log(res);
   
    if(res.status){
        return  res
    }
    if(!res.status){
        return null
    }
} catch (error) {
    console.log(error.message);
    
}
}
export default IsverifyUsers