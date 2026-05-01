
function getCurrentCategory(): string | null{
    const params = new URLSearchParams(window.location.search);
    const category = params.get('category');
    return category;
}

function setCurrentCategory(category:string | null){
    const url = new URL(window.location.href);
    if (category === null){
        url.searchParams.delete('category');
    }else{
        url.searchParams.set('category', category);
    }
    history.pushState({}, '', url);
}

export { getCurrentCategory , setCurrentCategory }