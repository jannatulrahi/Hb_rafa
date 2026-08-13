//Photo List
const photos = [
    "pic/pic/1f41b7ef-f91e-4372-9f0f-ee42e183f230.jpeg",
    "pic/pic/116d2963-812e-4f4b-9397-b443158a3dbc.jpeg",
    "pic/pic/1889a8ea-0c2f-43b1-b212-bfc4ea340f15.jpeg",
    "pic/pic/1a36e448-bbff-43d7-aa14-75ee1e341966.jpeg",
    "pic/pic/2dac570c-b2df-453d-bee3-768cc8b2123e.jpeg",
    "pic/pic/4a01798a-f49f-4224-90a0-e5790329b21b.jpeg",
    "pic/pic/5ce81c17-21d0-44f4-a6f5-7a911026f9a2.jpeg",
    "pic/pic/07c4b5f7-81ff-48a1-9122-2f57f31d9fd3.jpeg",
    "pic/pic/09adf017-f75b-4d87-8463-3b2fe8d418a6.jpeg",
    "pic/pic/31a265a6-2a87-4ade-9bb7-86921b14416e.jpeg",
    "pic/pic/65f87dbf-dcb7-4851-a80e-7d934afdb1cc.jpeg",
];
const captions = [
    "Every memory with you is special ❤️",
    "Your smile makes my day 😊",
    "Forever my favorite person 🌹",
    "You make my world beautiful 💕",
    "Happy Birthday, My Love 🎂",
    " Forever us ❤️ ",
    "You & Me Always 🥰",
    "You’re the reason my heart smiles ❤🥹",
    "Tum sukun ho meri 🌸",
    "ভালোবাসি পাখি 🪻🦢",
    "Please be mine for always 🕊️"
];

let index = 0;

// Show Gallery
function showGallery() {
    document.getElementById("welcome").classList.add("hidden");
    document.getElementById("gallery").classList.remove("hidden");

    // Start slideshow
    setInterval(changePhoto, 2000);
}

// Change Photos
function changePhoto() {
    index++;

    if(index >= photos.length){
        index = 0;
    }

    document.getElementById("photo").src = photos[index];
    document.getElementById("caption").innerHTML = captions[index];
}

// Show Question
function showQuestion(){

    document.getElementById("gallery").classList.add("hidden");

    document.getElementById("question").classList.remove("hidden");

}

// YES Button

document.getElementById("yes").onclick = function(){

    document.getElementById("question").classList.add("hidden");

    document.getElementById("letter").classList.remove("hidden");

}

// NO Button Run Away

const no = document.getElementById("no");

no.addEventListener("mouseover", function(){

    let x = Math.random()*250;

    let y = Math.random()*250;

    no.style.position="absolute";

    no.style.left=x+"px";

    no.style.top=y+"px";

});

// Show Gift

function showGift(){

    document.getElementById("letter").classList.add("hidden");

    document.getElementById("gift").classList.remove("hidden");

}

function showMessage(){
    document.getElementById("message").style.display="block";
}

// Floating Hearts

function createHeart(){

    const heart=document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML="❤️";

    heart.style.left=Math.random()*100+"vw";

    heart.style.fontSize=(20+Math.random()*20)+"px";

    document.body.appendChild(heart);

    setTimeout(function(){

        heart.remove();

    },6000);

}

setInterval(createHeart,500);
