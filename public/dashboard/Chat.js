import IsverifyUsers from "./CheckVerifyUsers.js";
import createToken from "../token.js";
import { BASE_URL } from "../config.js";
let senderId
const queryParams = new URLSearchParams(window.location.search);
const roomId = queryParams.get('roomId');
const Checking = async () => {

  // 2. .get('key_name') se value nikal lein
  if (!roomId) {
    setTimeout(()=>{location.replace("./NotFound.html")},3000) 
  }
  let res = await IsverifyUsers();
  console.log(res);
  senderId = res?.data?._id
  let nameIscheck = res?.data?.name.includes("Muhammad") ? res?.data?.name : `Muhammad ${res?.data?.name}`
  document.getElementById("UsersName").innerHTML = nameIscheck
  if (!res?.status && !res) {
    location.replace('../index.html');
  }



};
Checking();


// hit api on server and get all message
const GetAllMessages = async ()=>{
  try {
    let token = await createToken()
    console.log(token);
    
    let api  = await fetch(`${BASE_URL}/api/GetAllMessage/${roomId}`,{
        method : "GET",
            headers : {
                "Content-type" : "application/json",
                autherization : token ? token : ""
            }
    }) 
    let res = await api.json()
    console.log(res);
if(res.status){
console.log(res.friendId);

  renderMessages(res?.data , res.friendId)
  document.getElementById("friendName").innerHTML = res.friendName
}
} catch (error) {
    console.log(error.message);
    
}
}
GetAllMessages()

const chatMessages = document.getElementById('chatMessages');
const messageInput = document.getElementById('messageInput');



const renderMessages = async (message , friend)=>{

message.forEach((element) =>{
  let timeSet = new Date(element?.date) 
  const time = timeSet.toLocaleTimeString([], { 
    hour: '2-digit', 
    minute: '2-digit', 
    second: '2-digit', 
    hour12: true 
});
    // Create outgoing message template
    let messageDirection = element.userId !== friend ? "outgoing" : "incoming" 
    
    
    const msgHTML = `
        <div class="message-wrapper ${messageDirection}">
          <div class="message-box">${element?.text}</div>
          <span class="message-time">${time}</span>
        </div>
      `;

    chatMessages.innerHTML += msgHTML;
  
});

}

// Always scroll to bottom on load
const scrollToBottom = () => {
  chatMessages.scrollTop = chatMessages.scrollHeight;
};
scrollToBottom();

// Send Message Logic with Auto-Scroll
const sendMessage = async () => {
  try {
    const text = messageInput.value.trim();
    if (!text) return;

    // hit api on server
    let token = await createToken()
    let messageObj = {
      text: text,
      senderId: senderId,
      date : Date.now()
    }

    let api = await fetch(`${BASE_URL}/api/sendMessage/${roomId}`, {
      method: "POST",
      headers: {
        "Content-type": "application/json",
        autherization: token ? token : ""
      },
      body: JSON.stringify(messageObj)
    })
    let res = await api.json()
    console.log(res);

await GetAllMessages()

    messageInput.value = '';

    // Auto-scroll to latest message
    scrollToBottom();
  } catch (error) {
    console.log(error.message);

  }
};

// Press Enter to Send
messageInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    sendMessage();
  }
});
// Logout Handler
const logoutBtn = async () => {
  localStorage.removeItem("token");
  window.location.replace("../index.html");
}

window.logoutBtn = logoutBtn

window.sendMessage = sendMessage