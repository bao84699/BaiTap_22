const items = document.querySelectorAll(".item");
const image = document.querySelector(".img");


items.forEach(item => {
    item.addEventListener("dragover", (e) => {
        e.preventDefault(); // BẮT BUỘC
        item.classList.add("hover");
    });

    item.addEventListener("dragleave", () => {
        item.classList.remove("hover");
    });

    item.addEventListener("drop", () => {
        item.appendChild(image);
        item.classList.remove("hover");
    });
});
