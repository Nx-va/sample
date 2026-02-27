function upDate(previewPic){

    // Check if the event is triggering
    console.log("Mouse over triggered!");

    // Log alt text and source
    console.log("Alt text:", previewPic.alt);
    console.log("Image source:", previewPic.src);

    // Select the div with id="image"
    let imageDiv = document.getElementById("image");

    // Change the text to the alt text
    imageDiv.innerHTML = previewPic.alt;

    // Change the background image to the hovered image
    imageDiv.style.backgroundImage = "url('" + previewPic.src + "')";
}

function unDo(){

    // Select the div with id="image"
    let imageDiv = document.getElementById("image");

    // Reset background image to original (empty)
    imageDiv.style.backgroundImage = "url('')";

    // Reset text to original
    imageDiv.innerHTML = "Hover over an image below to display here.";
}