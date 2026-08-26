import AutherizationChecking from "./CheckAutherization.js";
import { BASE_URL } from "./config.js";
const CheckAndNevigate = async () => {
    let isCheck = await AutherizationChecking()
    console.log(isCheck);

    if (isCheck?.isverify) {
        location.replace("./dashboard/productHomePages.html")
    }
}
CheckAndNevigate()

// this is from nevigate function signUp to login
const showSignupForm = (e) => {
    e.preventDefault();
    document.getElementById('loginForm').classList.add('hidden');
    document.getElementById('signupForm').classList.remove('hidden');
}
// this is from nevigate function login to signUp

const showLoginForm = (e) => {
    e.preventDefault();
    document.getElementById('signupForm').classList.add('hidden');
    document.getElementById('loginForm').classList.remove('hidden');
}

// create login handlar 
let Lemail = document.getElementById("Lemail")
let Lpassword = document.getElementById("Lpassword")



const login = async (e) => {
    try {
        e.preventDefault();
        if (!Lemail.value || !Lpassword.value) {
            return alert("inputs feilds require")

        }
        if (!Lemail.value.includes("@") ||
            !Lemail.value.includes(".") ||
            !Lemail.value.includes("com")) {
            return alert("email is worng")
        }

        const userObj = {
            email: Lemail.value,
            password: Lpassword.value,
        }

        let api = await fetch(`${BASE_URL}/api/login`, {
            method: "POST",
            headers: {
                "Content-type": "application/json"
            },
            body: JSON.stringify(userObj)
        })
        const res = await api.json()
        if (!res.status) {
            Swal.fire({
                icon: "error",
                title: "Oops...",
                text: res.message || "Something went wrong!", // Agar message na mile toh fallback text
                footer: '<a href="#">Why do I have this issue?</a>'
            });
        } else {
            Swal.fire({
                title: res.message,
                icon: "success",
                draggable: true
            });
        }
        if (res.isverify && res.status) {
            setTimeout(() => {
                location.replace('./dashboard/productHomePages.html')
            }, 2000)
            localStorage.setItem("token", res.token)
            console.log(res);
            return
        } if (!res.isverify && res.status) {
            setTimeout(() => {
                location.replace('./OTP.html')
            }, 2000)
            localStorage.setItem("token", res.token)

            return
        }



    } catch (error) {
        console.log(error.message);
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: error.message || "Something went wrong!", // Agar message na mile toh fallback text
            footer: '<a href="#">Why do I have this issue?</a>'
        });
    }
}

// create signUp handlar
let name = document.getElementById("name")
let email = document.getElementById("email")
let password = document.getElementById("password")
let cpassword = document.getElementById("cpassword")
const signUp = async (e) => {
    try {
        e.preventDefault();
        if (!name.value || !email.value || !password.value || !cpassword.value) {
            return alert("inputs feilds require")

        }
        if (!email.value.includes("@") ||
            !email.value.includes(".") ||
            !email.value.includes("com")) {
            return alert("email is worng")
        }
        if (password.value < 8) {
            return alert("password Must be 8 Letter")
        }
        if (password.value !== cpassword.value) {
            return alert("not Match Password")
        }
        const userObj = {
            name: name.value,
            email: email.value,
            password: password.value,
        }

        let api = await fetch(`${BASE_URL}/api/signup`, {
            method: "POST",
            headers: {
                "Content-type": "application/json"
            },
            body: JSON.stringify(userObj)
        })
        const res = await api.json()
        if (!res.status) {
            Swal.fire({
                icon: "error",
                title: "Oops...",
                text: res.message || "Something went wrong!", // Agar message na mile toh fallback text
                footer: '<a href="#">Why do I have this issue?</a>'
            });
        } else {
            Swal.fire({
                title: res.message,
                icon: "success",
                draggable: true
            });


            setTimeout(() => {

                document.getElementById('signupForm').classList.add('hidden');
                document.getElementById('loginForm').classList.remove('hidden');

            }, 2000)
        }


    } catch (error) {
        console.log(error.message);
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: error.message || "Something went wrong!", // Agar message na mile toh fallback text
            footer: '<a href="#">Why do I have this issue?</a>'
        });
    }

}


const show = (elem)=>{
    console.log(elem.innerText);
  const  isCheck = elem.innerText === "show" ? 'text' : 'password'
  const  text = elem.innerText === "show" ? 'Hide' : 'show'
Lpassword.type = isCheck
password.type = isCheck
elem.innerText = text
}

window.show = show
window.signUp = signUp
window.login = login
window.showSignupForm = showSignupForm
window.showLoginForm = showLoginForm