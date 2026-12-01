// Скрипт формы: заполняет список выпечки из файла data/shop.json
async function fillProducts() {
    const select = document.getElementById("vendor_code")

    let responce = await fetch("data/shop.json")
    let content = await responce.json()

    select.innerHTML = content.map(p => `
        <option value="${p.vendor_code}">${p.title} — ${p.price} р.</option>
    `).join("")
}

fillProducts()
