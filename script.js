function openImage(img) {
    let viewer = document.getElementById("imageViewer");
    let fullImage = document.getElementById("fullImage");

    fullImage.src = img.src;
    viewer.style.display = "flex";
}

function closeImage() {
    document.getElementById("imageViewer").style.display = "none";
}