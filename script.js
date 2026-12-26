const glassCard = document.getElementById("glassCard");
const blurRange = document.getElementById("blurRange");
const opacityRange = document.getElementById("opacityRange");
const radiusRange = document.getElementById("radiusRange");
const borderRange = document.getElementById("borderRange");
const colorPicker = document.getElementById("colorPicker");

const blurValue = document.getElementById("blurValue");
const opacityValue = document.getElementById("opacityValue");
const radiusValue = document.getElementById("radiusValue");
const borderValue = document.getElementById("borderValue");

const cssOutput = document.getElementById("cssOutput");
const copyBtn = document.getElementById("copyBtn");
const randomBtn = document.getElementById("randomBtn");
const toast = document.getElementById("toast");
const presetBtns = document.querySelectorAll(".preset-btn[data-preset]");

function hexToRgb(hex) {
  const cleanHex = hex.replace("#", "");
  const r = parseInt(cleanHex.substring(0, 2), 16);
  const g = parseInt(cleanHex.substring(2, 4), 16);
  const b = parseInt(cleanHex.substring(4, 6), 16);
  return `${r}, ${g}, ${b}`;
}

function updateGlass() {
  const blur = blurRange.value;
  const opacity = opacityRange.value;
  const radius = radiusRange.value;
  const borderOpacity = borderRange.value;
  const rgb = hexToRgb(colorPicker.value);

  // Update displayed values
  blurValue.textContent = `${blur}px`;
  opacityValue.textContent = opacity;
  radiusValue.textContent = `${radius}px`;
  borderValue.textContent = borderOpacity;

  // Apply styles to live preview card
  const bg = `rgba(${rgb}, ${opacity})`;
  const border = `1px solid rgba(255, 255, 255, ${borderOpacity})`;
  const shadow = `0 8px 32px rgba(0, 0, 0, 0.35)`;

  glassCard.style.background = bg;
  glassCard.style.backdropFilter = `blur(${blur}px)`;
  glassCard.style.webkitBackdropFilter = `blur(${blur}px)`;
  glassCard.style.borderRadius = `${radius}px`;
  glassCard.style.border = border;
  glassCard.style.boxShadow = shadow;

  // Output copyable CSS
  cssOutput.textContent = `background: ${bg};
backdrop-filter: blur(${blur}px);
-webkit-backdrop-filter: blur(${blur}px);
border-radius: ${radius}px;
border: ${border};
box-shadow: ${shadow};`;
}

// Presets
const presets = {
  dark: { blur: 16, opacity: 0.45, radius: 20, border: 0.14, color: "#0f172a" },
  blue: { blur: 14, opacity: 0.22, radius: 22, border: 0.24, color: "#1d4ed8" },
  light: { blur: 12, opacity: 0.12, radius: 18, border: 0.28, color: "#ffffff" },
};

presetBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const p = presets[btn.dataset.preset];
    blurRange.value = p.blur;
    opacityRange.value = p.opacity;
    radiusRange.value = p.radius;
    borderRange.value = p.border;
    colorPicker.value = p.color;
    updateGlass();
  });
});

// Randomize
randomBtn.addEventListener("click", () => {
  blurRange.value = Math.floor(Math.random() * 24) + 4;
  opacityRange.value = (Math.random() * 0.45 + 0.08).toFixed(2);
  radiusRange.value = Math.floor(Math.random() * 32) + 8;
  borderRange.value = (Math.random() * 0.35 + 0.08).toFixed(2);
  colorPicker.value =
    "#" +
    Math.floor(Math.random() * 16777215)
      .toString(16)
      .padStart(6, "0");
  updateGlass();
});

// Copy CSS
copyBtn.addEventListener("click", () => {
  navigator.clipboard.writeText(cssOutput.textContent).then(() => {
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2000);
  });
});

// Live listeners
[blurRange, opacityRange, radiusRange, borderRange, colorPicker].forEach((el) =>
  el.addEventListener("input", updateGlass)
);

// Initial render
updateGlass();