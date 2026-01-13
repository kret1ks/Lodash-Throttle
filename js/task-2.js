// Потрібно забезпечити плавне переміщення об'єкту при русі мишкою. Рішення: використовуйте метод debounce з бібліотеки lodash. Встановіть час затримки в мілісекундах, наприклад 100мс, і передайте функцію, яка буде виконуватися при переміщенні мишкою.



const boxRef = document.querySelector("#box")



window.addEventListener("mousemove", _.debounce(mouseMove, 350))


function mouseMove (event) {
    const x = event.clientX
    const y = event.clientY


    boxRef.style.position = "absolute"
    boxRef.style.left = x + "px"
    boxRef.style.top = y + "px"
}

  