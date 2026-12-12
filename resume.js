import * as pdfjsLib from
  "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.10.38/pdf.min.mjs";

pdfjsLib.GlobalWorkerOptions.workerSrc =
  "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.10.38/pdf.worker.min.mjs";

const modal = document.getElementById("resumeModal");
const viewer = document.getElementById("pdfViewer");
const pageSelect = document.getElementById("pdfPage");
const sizeSelect = document.getElementById("pdfSize");
const zoomLevel = document.getElementById("zoomLevel");

let pdfDocument = null;
let pdfScale = 1;
let fitWidth = true;
let renderVersion = 0;
let oldOverflow = "";

// DISPLAY PDF PAGES

async function renderPDF() {

  if (!pdfDocument || !modal.open) return;

  const version = ++renderVersion;

  viewer.innerHTML = "";

  for (let i = 1; i <= pdfDocument.numPages; i++) {

    const page = await pdfDocument.getPage(i);

    if (version !== renderVersion) return;

    const original = page.getViewport({ scale: 1 });

    const styles = getComputedStyle(viewer);

    const availableWidth =
      viewer.clientWidth -
      parseFloat(styles.paddingLeft) -
      parseFloat(styles.paddingRight);

    const scale = fitWidth
      ? Math.max(0.1, availableWidth / original.width)
      : pdfScale;

    if (i === 1) {
      pdfScale = scale;
      zoomLevel.textContent =
        Math.round(scale * 100) + "%";
    }

    const viewport = page.getViewport({ scale });

    const ratio = Math.min(window.devicePixelRatio || 1, 2);

    const canvas = document.createElement("canvas");

    canvas.id = "resume-page-" + i;

    canvas.width = Math.ceil(viewport.width * ratio);
    canvas.height = Math.ceil(viewport.height * ratio);

    canvas.style.width = viewport.width + "px";
    canvas.style.height = viewport.height + "px";

    viewer.appendChild(canvas);

    await page.render({
      canvasContext: canvas.getContext("2d"),
      viewport: viewport,
      transform: [ratio, 0, 0, ratio, 0, 0]
    }).promise;

    if (version !== renderVersion) return;

  }

}

// OPEN RESUME

document.getElementById("resumeBtn")
.addEventListener("click", async () => {

  modal.showModal();

  oldOverflow = document.body.style.overflow;
  document.body.style.overflow = "hidden";

  viewer.textContent = "Loading resume...";

  try {

    if (!pdfDocument) {

      pdfDocument = await pdfjsLib.getDocument(
        "assets/resume.pdf"
      ).promise;

      pageSelect.innerHTML = "";

      for (let i = 1; i <= pdfDocument.numPages; i++) {

        const option = document.createElement("option");

        option.value = i;
        option.textContent = "Page " + i;

        pageSelect.appendChild(option);

      }

    }

    await renderPDF();

  } catch (error) {

    viewer.textContent =
      "Unable to load resume. Please check the PDF file.";

    console.error(error);

  }

});

// CLOSE RESUME

document.getElementById("closeResume")
.addEventListener("click", () => {

  modal.close();

});

modal.addEventListener("close", () => {

  renderVersion++;
  document.body.style.overflow = oldOverflow;

});

// ZOOM IN

document.getElementById("zoomIn")
.addEventListener("click", () => {

  fitWidth = false;

  pdfScale = Math.min(pdfScale + 0.25, 3);

  renderPDF();

});

// ZOOM OUT

document.getElementById("zoomOut")
.addEventListener("click", () => {

  fitWidth = false;

  pdfScale = Math.max(pdfScale - 0.25, 0.25);

  renderPDF();

});

// CHANGE PAGE SIZE

sizeSelect.addEventListener("change", () => {

  fitWidth = sizeSelect.value === "fit";

  if (!fitWidth) {
    pdfScale = Number(sizeSelect.value);
  }

  renderPDF();

});

// SELECT PAGE

pageSelect.addEventListener("change", () => {

  document.getElementById(
    "resume-page-" + pageSelect.value
  )?.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });

});

// RESPONSIVE PDF

window.addEventListener("resize", () => {

  if (modal.open && fitWidth) {
    renderPDF();
  }

});
