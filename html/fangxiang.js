let slideIndex = 0;
const slides = document.querySelector('.slides');
const totalSlides = slides.querySelectorAll('.slide').length;
var video = document.getElementById('myVideo');
function prevSlide() {
    slideIndex--;
    if (slideIndex < 0) {
        slideIndex = totalSlides - 1;
    }
    video.currentTime = 0;
    updateSlide();
}

function nextSlide() {
    slideIndex++;
    if (slideIndex >= totalSlides) {
        slideIndex = 0;
    }
    video.pause();
    video.currentTime = 0;
    updateSlide();
}

function updateSlide() {
    // 暂停当前活动的视频（如果有）
    const currentVideo = slides.querySelector('.slide.active video');
    console.log(currentVideo); // 打印当前视频元素以供调试
    if (currentVideo) {
        currentVideo.pause();
        currentVideo.currentTime = 0; // 重置视频播放位置到开始
    }

    // 隐藏所有幻灯片
    slides.querySelectorAll('.slide').forEach((slide, index) => {
        slide.classList.remove('active');
    });

    // 显示当前幻灯片
    slides.children[slideIndex].classList.add('active');
}