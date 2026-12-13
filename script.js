const cursor = document.querySelector(".cursor");
const cursorDot = document.querySelector(".cursor-dot");

document.addEventListener("mousemove", (e) => {
    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";

    cursorDot.style.left = e.clientX + "px";
    cursorDot.style.top = e.clientY + "px";
});
document.querySelectorAll("a, button").forEach((element) => {
    element.addEventListener("mouseenter", () => {
        cursor.style.width = "55px";
        cursor.style.height = "55px";
    });

    element.addEventListener("mouseleave", () => {
        cursor.style.width = "35px";
        cursor.style.height = "35px";
    });
});