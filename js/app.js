const umbrellaImg = document.getElementById("umbrella-image");
const logoPreview = document.getElementById("logo-preview");
const loader = document.getElementById("loader");

const uploadIcon = document.getElementById("upload-icon");
const uploadBtn = document.getElementById("upload-btn");
const logoInput = document.getElementById("logo-input");
const swatches = document.querySelectorAll(".swatch");
const uploadText = document.getElementById("upload-text");
const removeFileBtn = document.getElementById("remove-file");

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ALLOWED_TYPES = ["image/png", "image/jpeg"];

const state = {
  color: "pink",
  logoSrc: null,
};

function showLoader() {
  loader.classList.remove("hidden");
}

function hideLoader() {
  loader.classList.add("hidden");
}

function setTheme(color) {
  document.body.className = `theme-${color}`;
}

function setUmbrellaColor(color) {
  showLoader();
  state.color = color;

  setTheme(color);

  umbrellaImg.onload = () => {
    hideLoader();
  };

  umbrellaImg.src = `assets/umbrellas/${color}-umbrella.png`;
}

// Handle color change
swatches.forEach((btn) => {
  btn.addEventListener("click", () => {
    swatches.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const color = btn.dataset.color;
    setUmbrellaColor(color);
  });
});

// Upload logo
uploadBtn.addEventListener("click", () => {
  logoInput.click();
});

logoInput.addEventListener("change", () => {
  const file = logoInput.files[0];
  if (!file) return;

  // 🔍 Validation: file type
  if (!ALLOWED_TYPES.includes(file.type)) {
    alert("Only .png and .jpg files are allowed.");
    logoInput.value = "";
    return;
  }

  // 🔍 Validation: file size
  if (file.size > MAX_FILE_SIZE) {
    alert("File size must be 5MB or less.");
    logoInput.value = "";
    return;
  }

  showLoader();

  logoPreview.style.display = "none";

  const reader = new FileReader();

  reader.onload = () => {
    state.logoSrc = reader.result;

    logoPreview.src = reader.result;
    logoPreview.style.display = "block";

    // Show filename
    uploadText.textContent = file.name;

    // Show remove button
    removeFileBtn.classList.remove("hidden");

    hideLoader();
  };

  reader.readAsDataURL(file);
});

removeFileBtn.addEventListener("click", (e) => {
  e.stopPropagation();

  // Reset input
  logoInput.value = "";
  state.logoSrc = null;

  // Hide logo
  logoPreview.src = "";
  logoPreview.style.display = "none";

  // Reset button UI
  uploadText.textContent = "Upload Logo";
  removeFileBtn.classList.add("hidden");
});

// Initial load
window.onload = () => {
  setUmbrellaColor("pink");
};
