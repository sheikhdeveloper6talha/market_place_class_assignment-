import IsverifyUsers from "./CheckVerifyUsers.js";
import createToken from "../token.js";
import { BASE_URL } from "../config.js";
let id
const Checking = async () => {
  let res = await IsverifyUsers();
  console.log(res);
  id = res?.data?._id
  let nameIscheck = res?.data?.name.includes("Muhammad") ? res?.data?.name : `Muhammad ${res?.data?.name}`
  document.getElementById("UsersName").innerHTML = nameIscheck
  if (!res?.status) {
    setTimeout(() => {
      location.replace('../index.html');
    }, 1000);
  }
}
Checking();

let productGrid = document.getElementById("productGrid");

productGrid.innerHTML = `
<div class="body">
<div class="loader-container">
    <div class="ring"></div>
    <div class="ring-inner"></div>
    <div class="core-orb"></div>
  </div>
  </div>
  `
// Common Helper Function: UI Cards render karne ke liye
function renderProducts(productsList) {
  productGrid.innerHTML = ""; // Container clear karein

  if (!productsList || productsList.length === 0) {
    productGrid.innerHTML = `<h3 style="text-align: center; width: 100%;">No products found</h3>`;
    return;
  }

  productsList.forEach((items) => {
    productGrid.innerHTML += `
        <div class="product-card 3d-card">
          <div class="card-inner">
            <div class="card-image">
              <img src="${items?.image || ''}" alt="${items?.title || 'Product'}">
              <span class="badge category-badge">${items?.category || ''}</span>
              <span class="badge condition-badge">${items?.condition || ''}</span>
            </div>
            <div class="card-body">
              <h3 class="product-title">${items?.title || ''}</h3>
              <p class="product-desc">${items?.desc || ''}</p>
              <div class="card-footer">
                <div class="price-box">
                  <span class="price-label">Price</span>
                  <span class="product-price">$ ${items?.price || 0}</span>
                </div>
                <div class="card-actions">
                  
                  ${items.userId === id ? "This is your Products" : '<button class="btn btn-order">Order</button>'}
${items.userId === id ? "" : `<button class="btn btn-chat" onclick="Chat('${items?.userId}')">Chat</button>`}                </div>
              </div>
            </div>
          </div>
        </div>`;
  });
}

// Initial Fetch Call
export const GetProductsAll = async () => {
  try {
    let token = await createToken();

    let api = await fetch(`${BASE_URL}/api/GetAllProducts`, {
      method: "GET",
      headers: {
        "autherization": token ? token : "" 
      }
    });
    let res = await api.json();
    console.log(res);

    setTimeout(()=>{

    if (res?.status) {
      renderProducts(res?.data);
    } else {
      renderProducts([]);
    }
    },3000)

  } catch (error) {
    console.log("Error in GetProductsAll:", error.message);
  }
}
GetProductsAll();

// Filter API Call
async function getFilteredProducts() {
  try {
    const category = document.getElementById('filterCategory').value;
    const condition = document.getElementById('filterCondition').value;

    let token = await createToken();
    console.log(condition);

    // Query parameters build karna
    const queryParams = new URLSearchParams();
    if (category) queryParams.append("category", category);
    if (condition) queryParams.append("condition", condition);

    let api = await fetch(`${BASE_URL}/api/GetAllProducts?${queryParams.toString()}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "Authorization": token ? token : "",
        "autherization": token ? token : ""
      }
    });

    let res = await api.json();
    console.log(res);

    if (res.status) {
      // Recieved response ko screen par render karein
      renderProducts(res.data);
    } else {
      renderProducts([]);
    }
  } catch (error) {
    console.log("Filter Error:", error.message);
  }
}

// Event Listeners setup
document.getElementById('filterCategory').addEventListener('change', getFilteredProducts);
document.getElementById('filterCondition').addEventListener('change', getFilteredProducts);

// Logout Handler
const logoutBtn = async () => {
  localStorage.removeItem("token");
  window.location.replace("../index.html");
}

const Chat = async (userId) => {
try {
  let token = await createToken()
  let api = await fetch(`${BASE_URL}/api/roomCreate/${userId}` , {
    method : "GET",
      headers: {
        "Content-Type" : "application/json",
        "autherization": token ? token : "" 
      }
    
  })
  let res = await api.json()
  console.log(res);
// 1. URL Path Construct Karein (Absolute Path)
const chatUrl = `${window.location.origin}/public/dashboard/Chat.html?roomId=${res.roomId}`;

// 2. '_blank' se New Tab mein Kholein
window.open(chatUrl, '_blank');
} catch (error) {
  console.log(error.message);
  
}
}

window.logoutBtn = logoutBtn;
window.Chat = Chat;