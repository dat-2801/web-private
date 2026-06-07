// Thay đổi nội dung búc thư ở đây
var letterContent = "Gửi Hoài Tâm, Cảm ơn em vì đã đến và ở lại bên anh. Dù đôi lúc em hay dỗi, anh vẫn thấy điều đó thật đáng yêu. Anh thương em không chỉ vì những lúc em vui vẻ, mà còn cả những lúc em hờn dỗi, bởi tất cả đều là em – người mà anh luôn trân trọng và yêu thương. ❤️"

// Tốc độ viết chữ. Số càng nhỏ tốc độ càng nhanh. 50 là tốc độ khá phù hợp
durationWrite = 50 

// Hiệu ứng gõ chữ

function effectWrite () {
    var boxLetter = document.querySelector(".letterContent")
    letterContentSplited = letterContent.split("")
    
    letterContentSplited.forEach((val, index) => {
        setTimeout(() => {
            boxLetter.innerHTML += val    
        }, durationWrite* index)
    })
}

window.addEventListener("load", () => {
    setTimeout(() => {
        document.querySelector(".container").classList.add("active")
    }, 500)
})

var openBtn = document.querySelector(".openBtn")
openBtn.addEventListener("click", () => {
    document
      .getElementById("bgMusic")
      .play()

    document
      .querySelector(".cardValentine")
      .classList.add("active")

    document
      .querySelector(".container")
      .classList.add("close")
})

var cardValentine = document.querySelector(".cardValentine")

cardValentine.addEventListener("click", () => {
    cardValentine.classList.toggle("open")

    if(cardValentine.className.indexOf("open") != -1) {
        setTimeout(effectWrite, 500)
    } else {
        setTimeout(() => {
            document.querySelector(".letterContent").innerHTML = ""
        }, 1000)
    }
})