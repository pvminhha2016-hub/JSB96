//lay phim de bat sk chuyen mau nen
const theme_btn = document.getElementById("theme-btn");

// bat sk click cho nut mau den
theme_btn.addEventListener("click", function() {
        //lay thuoc tinh chuyen mau nene cau html
        // NOTE lay toan bo tag trong html dr kiem tim
        const current_theme = document.documentElement.getAttribute
    

    // kiem tra hien tai
    if (current_theme === "light") {
        // chuyen mau 
        document.documentElement.setAttribute("data-bs-theme", "dark")
        theme_btn.innerText = "Dark";

    } else {
        // chuyen  mau sang
        document.documentElement.setAttribute("data-bs-theme", "light")
        theme_btn.innerText = "Light";
    }
})