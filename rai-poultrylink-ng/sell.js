function showStatus(message, type) {
  const el = document.getElementById("formStatus");
  el.textContent = message;
  el.className = `form-status show ${type}`;
}

document.addEventListener("DOMContentLoaded", () => {
  populateSelect(document.getElementById("category"), CATEGORIES, "Select a category");
  populateSelect(document.getElementById("unit"), UNITS, "Select a unit");
  populateSelect(document.getElementById("state"), NIGERIAN_STATES, "Select your state");

  document.getElementById("sellForm").addEventListener("submit", (e) => {
    e.preventDefault();

    const submitBtn = document.getElementById("submitBtn");
    const data = {
      category: document.getElementById("category").value,
      title: document.getElementById("title").value.trim(),
      price: Number(document.getElementById("price").value),
      unit: document.getElementById("unit").value,
      quantity: Number(document.getElementById("quantity").value),
      state: document.getElementById("state").value,
      sellerName: document.getElementById("sellerName").value.trim(),
      phone: document.getElementById("phone").value.trim(),
      description: document.getElementById("description").value.trim(),
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    };

    if (!data.category || !data.title || !data.price || !data.unit || !data.state || !data.phone) {
      showStatus("Please fill in all required fields (marked *).", "err");
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Posting...";

    db.collection("listings").add(data)
      .then(() => {
        showStatus("✅ Your listing is live! Buyers can now find and contact you.", "ok");
        document.getElementById("sellForm").reset();
        submitBtn.disabled = false;
        submitBtn.textContent = "Post Listing";
      })
      .catch(err => {
        console.error(err);
        showStatus("Something went wrong posting your listing. Check your Firebase setup.", "err");
        submitBtn.disabled = false;
        submitBtn.textContent = "Post Listing";
      });
  });
});
