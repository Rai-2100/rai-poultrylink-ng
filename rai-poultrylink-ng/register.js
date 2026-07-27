// Registration Modal Handler

function showRegistrationModal() {
  // Check if visitor already registered in this session
  const registered = localStorage.getItem("rai_poultrylink_registered");
  if (registered === "true") {
    return; // Don't show modal again in this session
  }

  const modal = document.getElementById("registrationModal");
  if (modal) {
    modal.classList.add("show");
  }
}

function closeRegistrationModal() {
  const modal = document.getElementById("registrationModal");
  if (modal) {
    modal.classList.remove("show");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  // Show registration modal after 1 second
  setTimeout(showRegistrationModal, 1000);

  // Close button
  const closeBtn = document.querySelector(".modal-close");
  if (closeBtn) {
    closeBtn.addEventListener("click", closeRegistrationModal);
  }

  // Click outside modal to close
  const modal = document.getElementById("registrationModal");
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        closeRegistrationModal();
      }
    });
  }

  // Registration form submission
  const regForm = document.getElementById("registrationForm");
  if (regForm) {
    regForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const submitBtn = regForm.querySelector("button[type='submit']");
      const statusEl = document.getElementById("regStatus");
      
      const name = document.getElementById("visitorName").value.trim();
      const phone = document.getElementById("visitorPhone").value.trim();
      const email = document.getElementById("visitorEmail").value.trim();

      // Basic validation
      if (!name || !phone || !email) {
        statusEl.textContent = "Please fill in all fields";
        statusEl.className = "form-status show err";
        return;
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        statusEl.textContent = "Please enter a valid email address";
        statusEl.className = "form-status show err";
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = "Registering...";

      const registrationData = {
        name: name,
        phone: phone,
        email: email,
        registeredAt: firebase.firestore.FieldValue.serverTimestamp(),
        userAgent: navigator.userAgent,
        timestamp: new Date().toISOString()
      };

      // Save to Firebase
      db.collection("visitors").add(registrationData)
        .then(() => {
          statusEl.textContent = "✅ Welcome! Registration complete.";
          statusEl.className = "form-status show ok";
          
          // Mark as registered in this session
          localStorage.setItem("rai_poultrylink_registered", "true");
          
          // Clear form
          regForm.reset();
          
          // Close modal after 2 seconds
          setTimeout(() => {
            closeRegistrationModal();
          }, 2000);
          
          submitBtn.disabled = false;
          submitBtn.textContent = "Register & Continue";
        })
        .catch(err => {
          console.error("Registration error:", err);
          statusEl.textContent = "Registration failed. Please try again.";
          statusEl.className = "form-status show err";
          submitBtn.disabled = false;
          submitBtn.textContent = "Register & Continue";
        });
    });
  }
});
