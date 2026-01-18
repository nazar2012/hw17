const listEl = document.querySelector(".list")
const btnEl = document.querySelector(".btn")
const API_KEY = "54040917-f9e6420d7887ca7f24aa85fec";
let page = 1
const per_page = 12
const hor = "horizontal"

// fetch(`https://pixabay.com/api/?key=${API_KEY}&page=${page}&per_page=${per_page}`).then(res => res.json()).then(res => console.log(res))

function getPictureApi() {
    return fetch(`https://pixabay.com/api/?key=${API_KEY}&page=${page}&per_page=${per_page}&orientation=${hor}`).then(res => res.json())
}

getPictureApi().then(res => createImages(res.hits))

function createImages(array) {
    const item = array.map(({ largeImageURL, tags }) => {
        return `
    <li class="item">
        <img src="${largeImageURL}" alt="${tags}" class="img">
    </li>`
    }).join("")
    listEl.insertAdjacentHTML("beforeend", item)
}

btnEl.addEventListener("click", onClick)

function onClick() {
    page += 1
    getPictureApi().then(res => {
        if (res.hits.length === 0) {
            btnEl.disabled = true
            return
        }
        createImages(res.hits)
    })
}