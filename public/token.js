const createToken = async ()=>{
    try {
        let getToken = localStorage.getItem("token")
        
        
        if(getToken){
return await `Bearer ${getToken}`
        }
    } catch (error) {
        console.log(error.message);
        
    }
}

export default createToken