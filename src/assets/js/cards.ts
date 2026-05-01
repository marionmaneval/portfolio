import autoAnimate from "@formkit/auto-animate";
import { getCurrentCategory } from "./urlparams"

let cardsGrid: HTMLElement | null = null;
let cardsCache: HTMLElement[] = [];
let CARDS_INITIALIZED = false;

function initializeAutoAnimate(){
    const grid = document.getElementById("artwork-grid");
    setupCardsCache();
    if (grid) autoAnimate(grid);
}

function setupCardsCache(){
    if (CARDS_INITIALIZED) return;
    if (cardsGrid && cardsCache.length) {
        CARDS_INITIALIZED=true; 
        return;}
    cardsGrid = document.getElementById("artwork-grid");
    if (!cardsGrid) {
        CARDS_INITIALIZED=true;
        return;}
    cardsCache = Array.from(cardsGrid.querySelectorAll<HTMLElement>(".artwork-card"));
    cardsCache.forEach((cached_card)=>cached_card.classList.remove("hidden"));
    console.log(`Initialized cards cache with ${cardsCache.length} entries`);
    if (cardsCache.length == 0) {
        CARDS_INITIALIZED=true; 
        return;}
    const category = getCurrentCategory();
    renderCards(category);
}

function renderCards(category: string | null = null) {
    setupCardsCache();
    if (!cardsGrid) return;

    // First, remove cards that are displayed, and not of the right category.
    cardsGrid.querySelectorAll<HTMLElement>(".artwork-card").forEach((card) => {
        if (card.dataset.category !== category) {
            card.remove();
            console.log(`Removed card ${card.dataset.id} from the grid`)
        }
    });
    
    // Second, make a set with the ids of the cards that are still displayed
    const already_displayed_cards = new Set(Array
        .from(cardsGrid.querySelectorAll<HTMLElement>(".artwork-card"))
        .map((card) => card.dataset.id)
        .filter((id): id is string => typeof id === "string"));
    
    // Finally, add the cards that have the right category and that are not yet entered.
    cardsCache.forEach((card) => {
        if (card.dataset.id && 
            !already_displayed_cards.has(card.dataset.id) && 
            (card.dataset.category === category || category === "all")
        ){
            cardsGrid?.appendChild(card);
            console.log(`Added card ${card.dataset.id} to the grid`)
        }
    });

    // Lastly , order the cards by date (decrescent):
    // TODO
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeAutoAnimate);
    } else {
    initializeAutoAnimate();
}

export {renderCards}