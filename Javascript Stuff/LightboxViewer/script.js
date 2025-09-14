const lightbox = document.querySelector(".lightbox");
const galleryItems = document.getElementsByClassName("gallery-item");
const closeButton = document.getElementById("close-btn");
const lightboxItem = document.getElementById("lightbox-image");

for(let item of galleryItems){
    item.addEventListener("click", () => {
        lightbox.style.display = "flex";
        lightboxItem.src = item.src.replace("-thumbnail", "");
    });
}

closeButton.addEventListener("click", () => {
    lightbox.style.display = "none";
});

lightbox.addEventListener("click", () => {
    lightbox.style.display = "none";
});