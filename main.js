class User {
        constructor(age, name){
        this.id = id.Math.random();
        this.age= age;
        this.name = name;
    }
    postPublish() {
        Post.push;
    }
    postDataBase() {
        Post.id.push;
    }
    deletePost() {
        Post.id.delete;
    }
    editPost () {
        Post.id.content.edit;
    }
}

class Post {
    constructor(content, header, comment, likes){
        this.id = id.Math.random();
        this.content = content;
        this.header = header;
        this.comment = comment;
        this.likes = likes;
    }
    
}




let pages = 0
let currPage = 0
let posts = []
let  postPerPage = 5
async function getPosts(){
    const response = await fetch('https://jsonplaceholder.typicode.com/posts');
    let data = await response.json()
    posts = data
    pages = Math.floor(data.length / postPerPage)
}

function renderPagination(){
    let pagination = document.querySelector(".pagination");
    pagination.innerHTML = "";

    // стрелочка "назад"
    if(currPage != 0){
        pagination.innerHTML += `<button class="arrow prev"><=</button>`;
    }

    for (let i = 1; i <= pages; i++){
        if (i - 1 == currPage){
            pagination.innerHTML += `<div class="page active">${i}</div>`;
        } else {
            pagination.innerHTML += `<div class="page">${i}</div>`;
        }
    }

    // стрелочка "вперёд"
    if(currPage != pages - 1){
        pagination.innerHTML += `<button class="arrow next">=></button>`;
    }

    let pageBtns = document.querySelectorAll(".pagination .page");
    pageBtns.forEach((btn, i) => {
        btn.addEventListener("click", (e)=>{
            e.preventDefault();
            currPage = i;
            renderPage();
        });
    });

    // обработчик стрелки "назад"
    let prevBtn = document.querySelector(".pagination .prev");
    if (prevBtn) {
        prevBtn.addEventListener("click", ()=>{
            if (currPage > 0){
                currPage--;
                renderPage();
            }
        });
    }

    // обработчик стрелки "вперёд"
    let nextBtn = document.querySelector(".pagination .next");
    if (nextBtn) {
        nextBtn.addEventListener("click", ()=>{
            if (currPage < pages - 1){
                currPage++;
                renderPage();
            }
        });
    }
}


function renderPosts(currPage = 0, postPerPage = 10){
    let postList = document.querySelector("#post-list")
    postList.innerHTML = ""
    for (let i = currPage * postPerPage; i < (currPage + 1) * postPerPage; i++){
        let post = posts[i]
        postList.innerHTML += `
        <li class="postCard" data-id='${post.id}'>
            <div class="postCard-content">
            <h2 class="postCard-title">${post.title}</h2>
            <p class="postCard-text">${post.body}</p>
            </div>
        </li>
        `
    }
}
function renderPage(){
    renderPosts(currPage, postPerPage)
    renderPagination()
}
async function start(){
    await getPosts()
    renderPage()
    
}

start()