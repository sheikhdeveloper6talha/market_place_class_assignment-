import IsverifyUsers from "./CheckVerifyUsers.js";
import createToken from "../token.js";
import { BASE_URL } from "../config.js";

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

let mainProducts = document.getElementById("mainProducts");

// Elements from Form
const productForm = document.getElementById("productForm");
const productTitle = document.getElementById("productTitle");
const productImage = document.getElementById("productImage");
const productDesc = document.getElementById("productDesc");
const productCategory = document.getElementById("productCategory");
const productCondition = document.getElementById("productCondition");
const productPrice = document.getElementById("productPrice");
const productLocation = document.getElementById("productLocation");

// Elements for Preview
const adPreviewContainer = document.getElementById("adPreviewContainer");
const placeholderPreview = adPreviewContainer.querySelector(".placeholder-preview");
const previewCard = document.getElementById("previewCard");
const previewImage = document.getElementById("previewImage");
const previewTitle = document.getElementById("previewTitle");
const previewDesc = document.getElementById("previewDesc");
const previewCategoryBadge = document.getElementById("previewCategoryBadge");
const previewConditionBadge = document.getElementById("previewConditionBadge");
const previewPrice = document.getElementById("previewPrice");
const previewLocation = document.getElementById("previewLocation");

// Function to update the Live Preview
const updateAdPreview = (existingImageUrl = null) => {
  const titleVal = productTitle.value.trim();
  const descVal = productDesc.value.trim();
  const priceVal = productPrice.value.trim();
  const locationVal = productLocation.value.trim();
  const imageVal = productImage.files[0];

  // Agar text values, local file ya existing image URL moujood ho
  if (titleVal || descVal || priceVal || locationVal || imageVal || existingImageUrl) {
    placeholderPreview.classList.add("hidden");
    previewCard.classList.remove("hidden");

    // Update Text Content
    previewTitle.textContent = titleVal || "Product Title Goes Here";
    previewDesc.textContent = descVal || "Description placeholder...";

    // Update Price & Location
    const currency = "$";
    previewPrice.textContent = priceVal ? `${currency}${priceVal}` : `${currency}0.00`;
    previewLocation.innerHTML = `<i class="fas fa-map-marker-alt"></i> ${locationVal || "Location"}`;

    // Update Badges
    previewCategoryBadge.textContent = productCategory.value || "Electronics";
    previewConditionBadge.textContent = productCondition.value || "New";

    // Update Image Preview
    if (imageVal) {
      // Priority 1: Agar user ne nayi file input select ki ho
      const reader = new FileReader();
      reader.onload = function (e) {
        previewImage.src = e.target.result;
      };
      reader.readAsDataURL(imageVal);
    } else if (existingImageUrl && typeof existingImageUrl === "string") {
      // Priority 2: Agar Edit Mode par Cloudinary ki existing image aayi ho
      previewImage.src = existingImageUrl;
    } else {
      // Priority 3: Fallback placeholder image
      previewImage.src = "https://via.placeholder.com/280x160?text=Listing+Photo";
    }

  } else {
    placeholderPreview.classList.remove("hidden");
    previewCard.classList.add("hidden");
  }
};

// Add Event Listeners for Live Preview
[productTitle, productDesc, productCategory, productCondition, productPrice, productLocation].forEach(input => {
  input.addEventListener("input", () => updateAdPreview());
});

productImage.addEventListener("change", () => updateAdPreview());


let toogleIsCheckEdit = null; // null standard hai for non-edit state

const Addproduct = async (e) => {
  if (e) e.preventDefault();

  try {
    const file = productImage.files[0];
    const title = productTitle.value.trim();
    const desc = productDesc.value.trim();
    const category = productCategory.value;
    const condition = productCondition.value;
    const price = productPrice.value.trim();
    const location = productLocation.value.trim();

    const isEditing = toogleIsCheckEdit !== null && toogleIsCheckEdit !== "";

    if (!title || !desc || !category || !price || !location) {
      alert("Please fill in all required text fields!");
      return;
    }

    if (!isEditing && !file) {
      alert("Please upload an image for the new product!");
      return;
    }

    let token = await createToken();

    // FormData Prepare
    const formData = new FormData();
    if (file) formData.append("image", file);
    formData.append("title", title);
    formData.append("desc", desc);
    formData.append("category", category);
    formData.append("condition", condition);
    formData.append("price", price);
    formData.append("location", location);

    const submitBtn = document.getElementById("submitBtn");
    if (submitBtn) {
      submitBtn.textContent = isEditing ? "Updating Ad..." : "Publishing Ad...";
      submitBtn.disabled = true;
    }

    let url = `${BASE_URL}/api/addproduct`;
    let method = "POST";

    if (isEditing) {
      method = "PUT";
      formData.append("index", toogleIsCheckEdit);
    }

    let api = await fetch(url, {
      method: method,
      headers: {
        autherization: token ? token : ""
      },
      body: formData
    });

    if (!api.ok) {
      const errorText = await api.text();
      console.error("Server HTML/Error Response:", errorText);
      throw new Error(`Server Error (${api.status}): Operation failed.`);
    }

    let res = await api.json();

    if (res.status) {
      alert(isEditing ? "🎉 Product updated successfully!" : "🎉 Product listed successfully!");

      productForm.reset();
      if (typeof updateAdPreview === "function") updateAdPreview();

      toogleIsCheckEdit = null;

     
      GetProducts();
    }

  } catch (error) {
    console.log("Error:", error.message);
    alert(`Error: ${error.message}`);
  } finally {
    const submitBtn = document.getElementById("submitBtn");
    if (submitBtn) {
      submitBtn.textContent = "Post Ad Now";
      submitBtn.disabled = false;
    }
  }
};


// get all products
let ProductItems = [];
const GetProducts = async () => {
  mainProducts.innerHTML = "";
  try {
    let token = await createToken();
    console.log(token);

    let api = await fetch(`${BASE_URL}/api/GetProducts`, {
      method: "GET",
      headers: {
        autherization: token ? token : ""
      }
    });
    let res = await api.json();
    console.log(res);
    if (res?.status) {
      ProductItems = res.data;

      ProductItems.forEach((items, index) => {
        mainProducts.innerHTML += `
  <div class="product-card">
  <div class="card-image-wrapper">
    <img 
      src="${items?.image}" 
      alt="Product Image" 
      class="card-img"
    />
    <div class="card-badges">
      <span class="badge badge-category">${items?.category}</span>
      <span class="badge badge-condition">${items?.condition}</span>
    </div>
  </div>

  <div class="card-content">
    <div class="card-header">
      <h3 class="card-title">
        ${items.title}
      </h3>
      <p class="card-location">📍 Karachi, PK</p>
    </div>

    <p class="card-description">
      ${items?.desc}
    </p>

    <div class="card-footer">
      <div class="card-price-box">
        <span class="price-label">Price</span>
        <span class="card-price">$ ${items.price}</span>
      </div>

      <div class="card-actions">
        <button class="btn-action btn-edit" title="Edit Listing" onclick="edit(${index})">✏️ Edit</button>
        <button class="btn-action btn-delete" title="Delete Listing" onclick="deleteProduct(${index})">🗑️</button>
      </div>
    </div>
  </div>
  </div>
`;
      });
    }

  } catch (error) {
    console.log(error.message);
  }
};
GetProducts();


// Edit Button Handler
const edit = (index) => {
  console.log("Editing item index:", index);
  toogleIsCheckEdit = index;

  const selectedItem = ProductItems[index];
  if (!selectedItem) return;

  productTitle.value = selectedItem.title || "";
  productDesc.value = selectedItem.desc || "";
  productCategory.value = selectedItem.category || "";
  productCondition.value = selectedItem.condition || "";
  productPrice.value = selectedItem.price || "";
  productLocation.value = selectedItem.location || "karachi";

  const submitBtn = document.getElementById("submitBtn");
  if (submitBtn) submitBtn.textContent = "Update Ad Now";

  // Image URL direct Preview function ko pass kar di gayi hai
  updateAdPreview(selectedItem.image);
};

// delete function
const deleteProduct = async (index) => {
  try {
    const submitBtn = document.getElementById("submitBtn");
    if (submitBtn) {
      submitBtn.textContent = "Deleting Ad...";
      submitBtn.disabled = true;
    }

    let token = await createToken();

    let api = await fetch(`${BASE_URL}/api/addproduct`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        autherization: token ? token : "",
      },
      body: JSON.stringify({ index: index }),
    });

    if (!api.ok) {
      const errorText = await api.text();
      console.error("Server Error Response:", errorText);
      throw new Error(`Server Error (${api.status}): Delete failed.`);
    }

    let res = await api.json();

    if (res.status) {
      alert("🗑️ Product deleted successfully!");
      await GetProductsAll();
      GetProducts();
    }
  } catch (error) {
    console.log("Delete Error:", error.message);
    alert(`Error: ${error.message}`);
  } finally {
    const submitBtn = document.getElementById("submitBtn");
    if (submitBtn) {
      submitBtn.textContent = "Post Ad Now";
      submitBtn.disabled = false;
    }
  }
};
// Logout Handler
const logoutBtn = async () => {
  localStorage.removeItem("token");
  window.location.replace("../index.html");
}

window.logoutBtn = logoutBtn;
window.edit = edit;
window.deleteProduct = deleteProduct;
window.Addproduct = Addproduct;