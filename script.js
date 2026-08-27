//your JS code here. If required.
const output = document.getElementById("output");
const btn = document.getElementById("download-images-button");
const loading = document.getElementById("loading");
const error = document.getElementById("error");

const images = [
  { url: "https://picsum.photos/id/237/200/300" },
  { url: "https://picsum.photos/id/238/200/300" },
  { url: "https://picsum.photos/id/239/200/300" },
];

function downloadImage(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();

    img.onload = function () {
      resolve(url);
    };

    img.onerror = function () {
      reject(new Error(`Failed to download image: ${url}`));
    };

    img.src = url;
  });
}

function downloadImages() {
  loading.style.display = "block";
  error.textContent = "";
  output.innerHTML = "";

  const promises = images.map(image => downloadImage(image.url));

  Promise.all(promises)
    .then(downloadedUrls => {
      downloadedUrls.forEach(url => {
        const imgElement = document.createElement("img");
        imgElement.src = url;
        imgElement.alt = "Downloaded image";

        output.appendChild(imgElement);
      });

      loading.style.display = "none";
    })
    .catch(err => {
      loading.style.display = "none";
      error.textContent = err.message;
    });
}

btn.addEventListener("click", downloadImages);