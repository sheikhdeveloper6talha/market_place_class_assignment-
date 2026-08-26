import AutherizationChecking from "./CheckAutherization.js";
import createToken from "./token.js";
import { BASE_URL } from "./config.js";
const CheckAndNevigate = async () =>{
  let isCheck = await AutherizationChecking()
  let token = await createToken()
  console.log(isCheck);
 
    if(!isCheck?.isverify && !token){


      location.replace("../index.html")
      localStorage.removeItem("token")

    }

}
CheckAndNevigate()

// auto next button

const moveNext = (current, nextFieldID) =>{
       
      if (current.value.length >= 1 && current.value.length < 2) {
        document.getElementById(nextFieldID).focus();
      }
    }

    // verifyOTP 

let otp1 =  document.getElementById("otp1")
let otp2 =  document.getElementById("otp2")
let otp3 =  document.getElementById("otp3")
let otp4 =  document.getElementById("otp4")
let otp5 =  document.getElementById("otp5")
let otp6 =  document.getElementById("otp6")
const verifyOTP =  async (e)=>{
try {
  console.log("users");
  
  e.preventDefault()
  let token = await createToken()
let OTPvalue = otp1.value + 
otp2.value +
otp3.value +
otp4.value +
otp5.value + 
otp6.value ;
if(!otp1.value ||
  !otp2.value ||
  !otp3.value ||
  !otp4.value ||
  !otp5.value ||
  !otp5.value 
) return alert("Inputs Required")
  let api = await fetch(`${BASE_URL}/api/otpsend`, {
            method: "POST",
            headers: {
                "Content-type": "application/json",
                 autherization : token ? token : ""
            },
            body: JSON.stringify({otp : OTPvalue})
        })
        const res = await api.json()
console.log(res);
document.getElementById('error').innerHTML = res.message

if(res.status){

  location.replace("./dashboard/productHomePages.html")
}
} catch (error) {
console.log(error.message);
document.getElementById('error').innerHTML = error.message
  
} 
}

// resendOTP

    const resendOTP = async (e) =>{
      try {
console.log("i am running");
  let token = await createToken()
        e.preventDefault();
        let api = await fetch(`${BASE_URL}/api/otpResend`, {
            method: "GET",
            headers: {
                 autherization : token ? token : ""
            }
        })
        const res = await api.json()
console.log(res);
document.getElementById('error').innerHTML = res.message
      } catch (error) {
        
      }
    }


    window.moveNext = moveNext
    window.resendOTP = resendOTP
    window.verifyOTP = verifyOTP
    window.CheckAndNevigate = CheckAndNevigate