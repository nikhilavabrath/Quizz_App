//  we will create a function which will be called whenever a button is clicked!!!!
function changeMood(mood){
    // 1. create variables to find the parts of the page to change
    const body = document.body;
    const text = document.getElementById("status");
    //  we will do the changes using if-else conditions
    if(mood === "happy"){
        body.style.background = "#FFDE59"; // bright yellow

        body.style.color = "black";// Makes the text black
        text.textContent = "Keep Shining! 🌅"; // updates h1

    }else if(mood === "calm"){
        body.style.background = "#7091F5"; // soft blue
        body.style.color = "white";// Makes the text white
        text.textContent = "Take a Deep Breath... 🌬️"; // updates h1
    }
    else if(mood === "sad"){
        body.style.background = "#2D3436"; // dark gray
        body.style.color = "white";// Makes the text white
        text.textContent = "It's okay to feel this way... 🌧️"; // updates h1
    }
    else if(mood === "angry"){
        body.style.background = "#D63031"; // bright red
        body.style.color = "white";// Makes the text white
        text.textContent = "Deep masterbate master 🔥"; // updates h1
    }
}