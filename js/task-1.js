// Створіть слайдер на сторінці, який показує зображення. При переміщенні слайдера виконуйте деякі дії, наприклад, змінюйте розмір зображення. Використайте debounce для того, щоб ці дії виконувалися не занадто часто при швидкому переміщенні слайдера.



const inputRef = document.querySelector(".slider__input")
const imgRef = document.querySelector(".slider__image")

inputRef.addEventListener("input", _.debounce(handleResize, 350))

function handleResize (event) {
    const value = event.target.value
    console.log(value);
    imgRef.style.width = event.target.value + "px"
    
}


