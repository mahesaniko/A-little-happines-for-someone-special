/* =====================================
   A LITTLE HAPPINESS FOR YOU ♡
   JAVASCRIPT
===================================== */


/* =====================================
   1. PAGE NAVIGATION
===================================== */

function showPage(pageId) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    const targetPage = document.getElementById(pageId);
    targetPage.classList.add("active");

    const elements = targetPage.querySelectorAll(
        "h1, h2, h3, p, img, button"
    );

    elements.forEach((element, index) => {
        element.classList.remove("page-reveal");

        const directions = ["top", "left", "right"];

        element.dataset.enter = directions[index % 3];

        element.style.animationDelay = `${index * 0.12}s`;

        void element.offsetWidth;

        element.classList.add("page-reveal");
    });
}


/* =====================================
   2. MOOD SELECTION
===================================== */

const moodMessages = {

    sad: {
        title: "it's okay to feel sad, beyy ♡",
        text: "kamu nggak harus selalu pura-pura bahagia setiap saat beyy. nggak apa-apa kok kalau kamu mau nangis, nggak apa-apa kalau kamu butuh waktu. apa pun yang sedang kamu rasakan sekarang, aku akan selalu ada buat kamu.♡",
        image: "images/kucing sedih.png"
    },

    tired: {
        title: "you deserve a little rest ♡",
        text: "youre doing amazing today dan aku bangga banget sama kamu. jangan terlalu maksain diri, ya? istirahat dulu sebentar, tarik napas, dan ingat kalau kamu juga berhak untuk beristirahat. ♡",
        image: "images/kucing lelah.png"
    },

    okay: {
        title: "yayyy, my happy girl! ♡",
        text: "aku senang banget tahu kalau hari ini kamu merasa baik-baik ajaa! semoga senyum kamu bertahan sedikit lebih lama dan hal-hal indah terus datang ke kamu. kamu pantas kok mendapatkan semua kebahagiaan itu beyy! ♡",
        image: "images/kucing happy.png"
    }

};

function selectMood(mood) {

    const selectedMood = moodMessages[mood];

    if (!selectedMood) {
        console.error("Mood tidak ditemukan:", mood);
        return;
    }

    const moodTitle = document.getElementById("mood-title");
    const moodText = document.getElementById("mood-text");
    const moodCat = document.getElementById("mood-cat");

    if (moodTitle) {
        moodTitle.textContent = selectedMood.title;
    }

    if (moodText) {
        moodText.textContent = selectedMood.text;
    }

    if (moodCat) {
        moodCat.src = selectedMood.image;
        moodCat.alt = "Cat illustration for " + mood + " mood";

        moodCat.onerror = function () {
            console.error("Gambar tidak ditemukan:", selectedMood.image);
        };
    }

    showPage("message");
}


/* =====================================
   3. HUG ANIMATION
===================================== */

function resetHug() {

    const hugScene = document.querySelector(
        ".hug-scene, .hug-animation"
    );

    const hugChoice = document.getElementById("hug-choice");
    const hugResult = document.getElementById("hug-result");

    if (hugScene) {
        hugScene.classList.remove("give-hug", "no-hug");
    }

    if (hugChoice) {
        hugChoice.classList.remove("hidden");
        hugChoice.style.display = "";
    }

    if (hugResult) {
        hugResult.classList.add("hidden");
    }

    const hugTitle = document.getElementById("hug-title");
    const hugText = document.getElementById("hug-text");

    if (hugTitle) hugTitle.textContent = "";
    if (hugText) hugText.textContent = "";
}


function prepareHug() {

    const hugScene = document.querySelector(
        ".hug-scene, .hug-animation"
    );

    const hugChoice = document.getElementById("hug-choice");
    const hugResult = document.getElementById("hug-result");

    if (hugScene) {
        hugScene.classList.remove("give-hug", "no-hug");
    }

    if (hugChoice) {
        hugChoice.classList.add("hidden");
    }

    if (hugResult) {
        hugResult.classList.remove("hidden");
    }

    return hugScene;
}


function giveHug() {

    const hugScene = prepareHug();

    const hugTitle = document.getElementById("hug-title");
    const hugText = document.getElementById("hug-text");

    if (hugTitle) {
        hugTitle.textContent = "come hereee, beyyy! ♡";
    }

    if (hugText) {
        hugText.textContent =
            "peluk jauhhh yang paling erat buat kamuuu! kamu pantas dapet banyak cinta dan kehangatan, yaa. pengen rasanya bisa meluk kamu sekarang, biar kamu tahu kalau kamu nggak sendirian. i love youuu, beyy! ♡";
    }

    if (hugScene) {
        void hugScene.offsetWidth;
        hugScene.classList.add("give-hug");
    }
}


function noHug() {

    const hugScene = prepareHug();

    const hugTitle = document.getElementById("hug-title");
    const hugText = document.getElementById("hug-text");

    if (hugTitle) {
        hugTitle.textContent = "okayyy, no hug today! ♡";
    }

    if (hugText) {
        hugText.textContent =
            "gapapa kok, beyy! kalau sekarang belum mau dipeluk juga nggak masalah. kapan pun kamu butuh, aku selalu siap meluk kamu. jangan lupa, aku sayang kamuuu banyak-banyak! ♡";
    }

    if (hugScene) {
        void hugScene.offsetWidth;
        hugScene.classList.add("no-hug");
    }
}


/* =====================================
   4. SMILE PAGE - RANDOM JOKES
===================================== */

const jokes = [

    "i like your humor but i like hu-more! ♡",

    "are you a magician? because whenever you appear, everything feels a little brighter.",

    "jika bidadari hanya fiksi, lalu siapa yang kini sedang membaca tulisan ini?",

    "if happiness had a face, i'm pretty sure it would look a lot like yours. ♡",

    "jika melepaskanmu adalah jalan terbaik, aku lebih milih jalan jelek aja kalo gitu!",

    "knock knock! who's there? a little reminder that someone loves you very much. ♡",

    "tadinya aku mau cerita sesuatu tentang bunga, tapi aku sadar, kayanya nggak ada bunga secantik kamu bey!.",

    "what's my favorite notification? definitely a message from youuu!"
];


let previousJokeIndex = -1;


function newJoke() {

    const jokeText = document.getElementById("joke-text");

    if (!jokeText) return;

    let randomIndex;

    do {
        randomIndex = Math.floor(Math.random() * jokes.length);
    } while (
        jokes.length > 1 &&
        randomIndex === previousJokeIndex
    );

    previousJokeIndex = randomIndex;

    jokeText.style.opacity = "0";

    setTimeout(() => {

        jokeText.textContent = jokes[randomIndex];

        jokeText.style.transition = "opacity 0.5s ease";
        jokeText.style.opacity = "1";

    }, 250);
}


/* =====================================
   5. RESET WHEN RETURNING HOME
===================================== */

function goHome() {

    resetHug();
    showPage("home");
}


/* =====================================
   6. INITIALIZATION
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    resetHug();

    console.log("A Little Happiness is ready! ♡");

});