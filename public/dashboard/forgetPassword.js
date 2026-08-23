

import AutherizationChecking from "../CheckAutherization.js";
import { BASE_URL } from "../config.js";
const CheckAndNevigate = async () => {
    let isCheck = await AutherizationChecking()
    console.log(isCheck);

    if (isCheck?.isverify) {
        
window.location.replace(window.location.origin + "/public/dashboard/productHomePages.html")
    }
}
CheckAndNevigate()



// State variables
    let savedEmail = "";
    

    // Cards & Forms Elements
    const emailCard = document.getElementById("emailCard");
    const otpCard = document.getElementById("otpCard");
    const passwordCard = document.getElementById("passwordCard");

    const emailForm = document.getElementById("emailForm");
    const otpForm = document.getElementById("otpForm");
    const passwordForm = document.getElementById("passwordForm");

    // Helper: Show Message
    const showMsg = (elementId, msg, isError = true) => {
      const el = document.getElementById(elementId);
      el.textContent = msg;
      el.className = `message ${isError ? 'error' : 'success'}`;
    };

// 1. Send OTP API Call
const sendOtpApi = async (email) => {
    console.log("Sending OTP to:", email);
    
    try {
        const res = await fetch(`${BASE_URL}/api/send-otp`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email })
        });

        // Ek hi baar json parse karein
        const data = await res.json();
        console.log("Backend Response:", data);

        return data; 
    } catch (err) {
        console.log("Fetch Error:", err.message);
        return { status: false, message: "Network/Server Error" };
    }
};
    // 2. Verify OTP API Call
    const verifyOtpApi = async (email, otp) => {
      try {
        const res = await fetch(`${BASE_URL}/api/verifyPas`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, otp })
        });
        return await res.json();
      } catch (err) {
        return { status: false, message: "Network/Server Error" };
      }
    };

    // 3. Reset Password API Call
    const resetPasswordApi = async (email, newPassword) => {
      try {
        const res = await fetch(`${BASE_URL}/reset-password`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, newPassword })
        });
        return await res.json();
      } catch (err) {
        return { status: false, message: "Network/Server Error" };
      }
    };

    // --- Event Listeners ---

    // Step 1: Submit Email
    emailForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const email = document.getElementById("userEmail").value.trim();
      showMsg("emailMsg", "Sending OTP...", false);

      const res = await sendOtpApi(email);

      if (res.status) {
        savedEmail = email; // State me email save kar li
        emailCard.classList.add("hidden");
        otpCard.classList.remove("hidden");
      } else {
        showMsg("emailMsg", res.message, true);
      }
    });

    // Step 2: Submit OTP
    otpForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const otp = document.getElementById("otpInput").value.trim();
      showMsg("otpMsg", "Verifying...", false);

      const res = await verifyOtpApi(savedEmail, otp);

      if (res.status) {
        otpCard.classList.add("hidden");
        passwordCard.classList.remove("hidden");
      } else {
        showMsg("otpMsg", res.message, true);
      }
    });

    // Step 3: Submit New Password
    passwordForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const newPassword = document.getElementById("newPassword").value;
      const confirmPassword = document.getElementById("confirmPassword").value;

      if (newPassword !== confirmPassword) {
        showMsg("passMsg", "Passwords match nahi ho rahe!", true);
        return;
      }

      showMsg("passMsg", "Updating Password...", false);

      const res = await resetPasswordApi(savedEmail, newPassword);

      if (res.status) {
        showMsg("passMsg", "Password update ho gaya! Login page par redirect ho rahe hain...", false);
        setTimeout(() => {
          window.location.replace(window.location.origin + "/index.html");
        }, 1500);
      } else {
        showMsg("passMsg", res.message, true);
      }
    });