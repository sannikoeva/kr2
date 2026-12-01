// Скрипт страницы программы: данные читаются из файла data/program.json

// Карточка человека: фото, ФИО, почта и дополнительные кнопки (extra)
function personCard(person, extra) {
    return `
        <div class="col-12 col-md-6">
            <div class="card h-100">
                <div class="row g-0">
                    <div class="col-4">
                        <img src="${person.photo}" class="img-fluid rounded-start" alt="${person.name}">
                    </div>
                    <div class="col-8">
                        <div class="card-body">
                            <small class="text-muted">${person.role || 'Студент'}</small>
                            <h6>${person.name}</h6>
                            <p class="mb-2"><a href="mailto:${person.email}">${person.email}</a></p>
                            ${extra}
                        </div>
                    </div>
                </div>
            </div>
        </div>`;
}

fetch('data/program.json')
    .then(response => response.json())
    .then(PROGRAM => {
        // 1. Описание программы и ссылка на её сайт
        document.getElementById('program_info').innerHTML = `
            <p class="card-text">${PROGRAM.program.description}</p>
            <a class="btn btn-warning" href="${PROGRAM.program.site}" target="_blank">
                Сайт программы «${PROGRAM.program.name}»
            </a>`;

        // 2. Студент и ссылки на контрольные работы
        const works = `
            <a class="btn btn-sm btn-warning" href="${PROGRAM.student.work1}">Контрольная 1</a>
            <a class="btn btn-sm btn-warning" href="${PROGRAM.student.work2}">Контрольная 2</a>`;
        document.getElementById('student_info').innerHTML = personCard(PROGRAM.student, works);

        // 3. Руководитель и менеджер программы
        const staff = [PROGRAM.head, PROGRAM.manager];
        document.getElementById('staff_info').innerHTML = staff.map(person => personCard(person, `
            <a class="btn btn-sm btn-outline-dark" href="${person.page}" target="_blank">Страница</a>
        `)).join('');
    })
    .catch(error => console.error('Ошибка загрузки данных:', error));
