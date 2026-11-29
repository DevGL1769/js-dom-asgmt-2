const imgContainer = document.querySelector('.image-container');

const defaultImage = document.createElement('img');
defaultImage.src = "q2 assets/carpet-cleaning-dog-urine-removal-battersea.jpg";
defaultImage.alt = "Default image"
imgContainer.append(defaultImage);

const button = document.querySelector('.like-button');
const likeIcon = document.querySelector('.like-icon');

let isLiked = false;

button.addEventListener('click', () => {
    isLiked = !isLiked;
    if(isLiked){
        button.style.backgroundColor = '#0D6EFD';
        button.style.color = '#ffffff';
        likeIcon.style.color = '#0D6EFD';
        defaultImage.src = "q2 assets/happy-dog.webp";
    } else {
        defaultImage.src = "q2 assets/carpet-cleaning-dog-urine-removal-battersea.jpg";
        defaultImage.alt = "Default image"
        button.style.backgroundColor = '';
        button.style.color = '';
        likeIcon.style.color = '';
    }
    
})