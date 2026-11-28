const imgContainer = document.querySelector(".image-container");
const buttons = document.querySelectorAll('.btn');

const defaultImage = document.createElement("img");
defaultImage.src = "season trees collage.jpg";
defaultImage.alt = "Default season image";
imgContainer.append(defaultImage);

const seasonImage = ['Spring','Summer','Autumn','Winter'];

buttons.forEach((button) => {
    button.addEventListener('click', () => {
        const season = button.textContent.trim();
        if(seasonImage.includes(season)) {
            if(season === 'Spring'){
                defaultImage.src = "spring_trees.jpg";
                defaultImage.alt = "Spring Trees";
            } else if(season === "Summer"){
                defaultImage.src = "summer-trees.jpg";
                defaultImage.alt = "Summer Trees";
            } else if(season === "Autumn"){
                defaultImage.src = "autumn trees.jpg";
                defaultImage.alt = "Autumn Trees";
            } else {
                defaultImage.src = "winter trees.jpg";
                defaultImage.alt = "Winter Trees";
            }
        }
    })
})