const getPostsForm = document.querySelector('.get-posts-form')
const getPostsInputElement = document.getElementById('get-post')
const resultElement = document.querySelector('.result')




getPostsForm.addEventListener('submit', (e) => {
    e.preventDefault()

    let value = getPostsInputElement.value
    getPost(value)

})


function getPost(num) {

    fetch(`https://jsonplaceholder.typicode.com/posts?_limit=${num}`)
      .then(response => response.json())
      .then(json => {
        console.log(json) 
          
        resultElement.innerHTML = json.map(({title}) => `<p>${title}</p>`).join('');
        resultElement.classList.add('show')
      }
    
    )
}


const getPostsCommentsForm = document.querySelector('.get-posts-comments-form');
const getPostsCommentsInputElement = document.getElementById('get-posts-comments')


getPostsCommentsForm.addEventListener('submit', (e) => {
  e.preventDefault()

 getPostComments(getPostsCommentsInputElement.value).then((result) => console.log(result))
  

   resultElement.textContent = 'Смотрите консоль ❤︎'
  resultElement.classList.add('show')
  
})

async function getPostComments(num) {
    const posts = await fetch(`https://jsonplaceholder.typicode.com/posts?_limit=${num}`).then((response) => response.json())
    const comments = await fetch('https://jsonplaceholder.typicode.com/comments').then((response) => response.json())

    return posts.map((post) => ({
      ...post,
      comments: comments.filter((comment => comment.postId === post.id))
    }))


}


const getPostsCommentsUsersForm = document.querySelector('.get-posts-comments-users-form');
const getPostsCommentsUsersInputElement = document.getElementById('get-posts-comments-users')

getPostsCommentsUsersForm.addEventListener('submit', (e) => {
  e.preventDefault()

 getPostCommentsUsers(getPostsCommentsUsersInputElement.value).then((result) => console.log(result))
  
  resultElement.textContent = 'Смотрите консоль ❤︎'
  resultElement.classList.add('show')
})

async function getPostCommentsUsers(num) {
    const posts = await fetch(`https://jsonplaceholder.typicode.com/posts?_limit=${num}`).then((response) => response.json())
    const comments = await fetch('https://jsonplaceholder.typicode.com/comments').then((response) => response.json())
    const users = await fetch('https://jsonplaceholder.typicode.com/users').then((response) => response.json())

    return posts.map((post) => ({
      ...post,
      comments: comments.filter((comment => comment.postId === post.id)),
      user: users.filter((user) => user.id === post.userId)
    }))

}