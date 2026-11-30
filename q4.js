const decButton = document.getElementById('dec-button');
const incButton = document.getElementById('inc-button');

const imgSmallWarning = document.getElementById('img-small-warning');
const imgLargeWarning = document.getElementById('img-large-warning');

const image = document.getElementById('image-container');

let currentWidth = 300;

const imgWidthDisplay = document.getElementById('img-size-msg');

function updateUI() {
    imgWidthDisplay.textContent = `Width: ${currentWidth}px`;
    image.style.width = `${currentWidth}px`;
    if(currentWidth < 200){
        imgSmallWarning.style.display = 'block';
        imgSmallWarning.style.color = 'red';
        imgLargeWarning.style.display = 'none';
    } else if(currentWidth > 320) {
        imgSmallWarning.style.display = 'none';
        imgLargeWarning.style.display = 'block';
        imgLargeWarning.style.color = 'red';
    } else {        
        imgSmallWarning.style.display = 'none';
        imgLargeWarning.style.display = 'none';
    }
}

updateUI();

decButton.addEventListener('click', () => {
    currentWidth-=5;
    if(currentWidth<=5){
        decButton.disabled = true;
    }
    updateUI();
})

incButton.addEventListener('click', () => {
    currentWidth+=5;
    updateUI();
    if(currentWidth>5){
        decButton.disabled = false;
    }
})