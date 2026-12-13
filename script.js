function upDate(previewPic) {
  console.log("Evento disparado en upDate");
  console.log("alt:", previewPic.alt);
  console.log("src:", previewPic.src);

  const imageDiv = document.getElementById("image");
  imageDiv.textContent = previewPic.alt;
  imageDiv.style.backgroundImage = `url('${previewPic.src}')`;
}

function unDo() {
  const imageDiv = document.getElementById("image");
  imageDiv.style.backgroundImage = "url('')";
  imageDiv.textContent = "Pase el ratón por encima de una imagen para mostrarla aquí";
}

// Alias en español por si tu HTML llama a deshacer() directamente
function deshacer() {
  unDo();
}
