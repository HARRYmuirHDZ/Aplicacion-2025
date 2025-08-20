// Reemplaza con la URL de tu modelo Teachable Machine exportado
const URL = "TU_MODELO_TEACHABLE_MACHINE_URL/";

let model, webcam, maxPredictions;

async function init() {
  const modelURL = URL + "model.json";
  const metadataURL = URL + "metadata.json";

  model = await tmImage.load(modelURL, metadataURL);
  maxPredictions = model.getTotalClasses();

  // Activar cámara
  const flip = true; // voltear imagen para selfie
  webcam = new tmImage.Webcam(320, 240, flip);
  await webcam.setup({ facingMode: "environment" }); // trasera si está disponible
  await webcam.play();
  document.getElementById("webcam").replaceWith(webcam.canvas);

  window.requestAnimationFrame(loop);
}

async function loop() {
  webcam.update(); // actualiza frame
  await predict();
  window.requestAnimationFrame(loop);
}

async function predict() {
  const prediction = await model.predict(webcam.canvas);
  prediction.sort((a,b) => b.probability - a.probability);
  const top = prediction[0];

  let resultText = "";
  if(top.probability > 0.7){
    resultText = `🔹 ${top.className} — ${(top.probability*100).toFixed(1)}%`;
    // Aquí puedes enlazar tu base de datos para mostrar tamaño, material, precio, etc.
  } else {
    resultText = "No reconocido";
  }

  document.getElementById("results").innerText = resultText;
}

init();
