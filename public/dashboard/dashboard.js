import IsverifyUsers from "./CheckVerifyUsers.js";

const Checking = async () => {
  let res = await IsverifyUsers();
  console.log(res);
 let nameIscheck = res?.data?.name.includes("Muhammad") ? res?.data?.name :  `Muhammad ${ res?.data?.name}`   
    document.getElementById("UsersName").innerHTML = nameIscheck
  if (!res?.status && !res) {
   setTimeout(()=>{
    location.replace('../index.html');

   },3000)
  }
};
Checking();
const logoutBtn = async () => {
  localStorage.removeItem("token");
  window.location.replace("../../index.html");
}

window.logoutBtn = logoutBtn;
