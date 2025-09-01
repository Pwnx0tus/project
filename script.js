const scroll = new LocomotiveScroll({
    el: document.querySelector('main'),
    smooth: true
});

function animation() {


    var elem = document.querySelector(".elem-container")
    var fix = document.querySelector(".fixed-image")
    elem.addEventListener("mouseenter", function () {
        fix.style.display = "block"
    })
    elem.addEventListener("mouseleave", function () {
        fix.style.display = "none"
    })

    var elems = document.querySelectorAll(".elem")
    elems.forEach(function (e) {
        e.addEventListener("mouseenter", function () {
            var image = e.getAttribute("data-image")
            console.log(image)
            fix.style.backgroundImage = `url(${image})`
        })
    })

}

function swiper() {
    var swiper = new Swiper(".mySwiper", {
        slidesPerView: "auto",
        centeredSlides: true,
        spaceBetween: 50,
    });
}

swiper()
animation()
var navimg = document.querySelector("nav img")
var pull = document.querySelector("#fullscr")
var flag = 0
document.querySelector("nav h3").addEventListener("click", function () {

    if (flag == 0) {
        pull.style.top = "0"
        navimg.style.opacity = 0
        flag = 1
    }
    else{
        pull.style.top = "-100%"
        navimg.style.opacity = 0
        flag = 0
    }
})