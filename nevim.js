const wrapper = document.getElementById('slides-wrapper');
const images = document.querySelectorAll('#slides-wrapper img');
let index = 0;
 
function showSlide(newIndex) {

    if (newIndex >= images.length) {
        index = 0;
    } else if (newIndex < 0) {
        index = images.length - 1;
    } else {
        index = newIndex;
    }

    wrapper.style.transform = `translateX(${-index * 100}%)`;
}
 
function next() { showSlide(index + 1); }
function prev() { showSlide(index - 1); }
 
document.getElementById('nextTop').addEventListener('click', next);
document.getElementById('prevTop').addEventListener('click', prev);
document.getElementById('nextSide').addEventListener('click', next);
document.getElementById('prevSide').addEventListener('click', prev);
 
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') next();
    if (e.key === 'ArrowLeft') prev();
});