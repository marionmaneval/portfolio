import { renderCards } from "./cards"
import { getCurrentCategory, setCurrentCategory } from "./urlparams"

const HIGHLIGHT_BUTTON = ["bg-primary", "text-primary-content"];
const TOP_BAND_LG = "50vh";
const TOP_BAND_SM = "18vh";
const INDEX_BUTTON_TOP_MARGIN = "mt-[25vh]";
const HIDE_DELAY = 1000; //In milliseconds, should match disapearable transition duration

function initializeButtons() {
    console.log("Initializing buttons");
    setupIndexButton();
    setupCategoryButtons();
    const category = getCurrentCategory();
    if (category !== null){
        setCategoryLayout(category);
    }
    else {
        setIndexLayout();
    }
}

function setupIndexButton() {
    const button = document.getElementById("index-button");
    button?.addEventListener("click", setIndexLayout);
    console.log("Initialized index button");
}

function setupCategoryButtons() {
    document.querySelectorAll<HTMLElement>(".category-button").forEach((element) => {
        const category = element.dataset.category;
        if (!category) return;
        if (element.dataset.collapseOnClick === "false") return;
        element.addEventListener("click", (e) => { 
            setCategoryLayout(category);
        });
        console.log(`Initialized button ${category}`);
    });
}

function setIndexLayout(){
    unHighlightCategoryButtons();
    renderCards();
    setTopBandLarge();
    showIndexContent();
    setCurrentCategory(null);
}

function setCategoryLayout(category : string){
    unHighlightCategoryButtons();
    highlightCategoryButton(category);
    renderCards(category);
    hidesIndexContent();
    setTopBandSmall();
    setCurrentCategory(category);
}

function unHighlightCategoryButtons() {
    // unhighlight all the category buttons
    document.querySelectorAll(".category-button").forEach((element) => {
        HIGHLIGHT_BUTTON.forEach((cls) => element.classList.remove(cls));
    });
}

function highlightCategoryButton(category : string){
    // highlight given category button
    const button = document.getElementById(`${category}-button`)
    HIGHLIGHT_BUTTON.forEach((cls) => button?.classList.add(cls));
}

function setTopBandSmall(){
    const html = document.documentElement;
    html.dataset.state = "category";
    // document.getElementById("top-band")?.classList.add("top-band-small");
    // const ibutton_container = document.getElementById("index-button-container");
    // if (ibutton_container){
    //     ibutton_container.classList.add("reduced-button-size");
    // }
}

function setTopBandLarge(){
    const html = document.documentElement;
    html.dataset.state = "index";
    // document.getElementById("top-band")?.classList.remove("top-band-small");
    // const ibutton_container = document.getElementById("index-button-container");
    // if (ibutton_container){
    //     ibutton_container.classList.remove("reduced-button-size");
    // }
}

function showIndexContent(){
    // show the index text
    const index_content = document.getElementById("index-content");
    if (index_content){
        index_content.style.display = "block";
    }
}

function hidesIndexContent(){
    // hides the index text
    const index_content = document.getElementById("index-content");
    if (index_content){
        index_content.style.display = "none";
    }
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeButtons);
    } else {
    initializeButtons();
}

export {setupIndexButton, 
        setIndexLayout, 
        setCategoryLayout}