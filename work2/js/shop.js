// Скрипт магазина: читает data/shop.json, фильтрует, сортирует и выводит карточки

// Загружает данные и перерисовывает список карточек
async function getResponce() {

    // 1. Читаем файл с данными
    let responce = await fetch("data/shop.json")
    let content = await responce.text()
    content = JSON.parse(content)

    // 2. Сортировка: по цене или по названию (выбирается радиокнопкой)
    if (document.getElementById("price").checked) {
        content.sort((a, b) => a.price - b.price)
    }
    if (document.getElementById("title").checked) {
        content.sort((a, b) => a.title.localeCompare(b.title, "ru"))
    }

    // 3. Поиск: слово из поля ищем в названии, описании и цене
    let word = document.getElementById("search").value.toLowerCase()
    let content_filter = content.filter((product) => {
        return (
            product.title.toLowerCase().includes(word) ||
            product.description.toLowerCase().includes(word) ||
            product.price.toString().includes(word)
        )
    })

    // 4. Выводим карточки в контейнер (старое содержимое очищаем)
    let node_for_insert = document.getElementById("node_for_insert")
    node_for_insert.innerHTML = ""

    for (let key in content_filter) {
        node_for_insert.innerHTML += `
            <li class="col-12 col-sm-6 col-lg-4 p-2">
                <div class="d-flex flex-column h-100 p-2 border rounded bg-body">
                    <img class="align-self-center img-fluid" src="${content_filter[key].img}" alt="${content_filter[key].title}">
                    <h5 class="card-title">${content_filter[key].title}</h5>
                    <p class="card-text">${content_filter[key].description}. Цена ${content_filter[key].price} р.</p>
                    <input type="hidden" name="vendor_code" value="${content_filter[key].vendor_code}">
                    <p class="card-text mt-auto">
                        Заказать, шт.:
                        <input class="w-25" type="number" min="0" max="50" value="0" name="amount">
                    </p>
                </div>
            </li>`
    }
}

// Пересчитываем список при вводе в поиск и при смене сортировки
document.getElementById("search").addEventListener("input", getResponce)
document.getElementById("price").addEventListener("change", getResponce)
document.getElementById("title").addEventListener("change", getResponce)

// Первая загрузка страницы
getResponce()
