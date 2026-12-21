const defaultProjects = [
    { id: 1, title: "VOLGA CHAMP", city: "Нижний Новгород", desc: "Зимний чемпионат, сезон 2026.", img: "images/dance1.jpg" },
    { id: 2, title: "TOK$IS — концерт в Москве", city: "Москва", desc: "Выступление на концерте TOK$IS, Москва.", img: "images/dance2.jpg" },
    { id: 3, title: "TOK$IS — второй выход", city: "Москва", desc: "Ещё один номер на концерте TOK$IS в Москве.", img: "images/dance3.jpg" },
    { id: 4, title: "SWAGLAND в Питере", city: "Санкт-Петербург", desc: "Выступление на фестивале SWAGLAND, Санкт-Петербург.", img: "images/dance4.jpg" },
    { id: 5, title: "WORLD OF DANCE — Турция", city: "Турция", desc: "Международное выступление, весна 2026.", img: "images/dance5.jpg" }
];

let projects = [...defaultProjects];
let filtered = [...projects];

const grid = document.getElementById('projects-grid');
const searchInput = document.getElementById('search');
const filterCity = document.getElementById('filter-city');
const addForm = document.getElementById('add-form');
const submitBtn = document.getElementById('submit-btn');
const formMsg = document.getElementById('form-msg');
const themeToggle = document.getElementById('theme-toggle');
const modal = document.getElementById('modal');
const modalClose = document.getElementById('modal-close');

function renderCards(list) {
    grid.innerHTML = '';
    list.forEach(p => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.id = p.id;

        const img = document.createElement('img');
        img.src = p.img;
        img.alt = "Фото выступления " + p.title;
        img.loading = 'lazy';

        const content = document.createElement('div');
        content.classList.add('card-content');

        const h3 = document.createElement('h3');
        h3.textContent = p.title;

        const cityP = document.createElement('p');
        cityP.textContent = p.city;

        const descP = document.createElement('p');
        descP.textContent = p.desc;

        const delBtn = document.createElement('button');
        delBtn.classList.add('delete-card');
        delBtn.type = 'button';
        delBtn.textContent = '×';
        delBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            projects = projects.filter(item => item.id !== p.id);
            filterAndRender();
        });

        card.addEventListener('mouseover', () => {
            card.title = "Нажмите, чтобы посмотреть фото";
        });

        card.addEventListener('click', () => {
            document.getElementById('modal-img').src = p.img;
            document.getElementById('modal-title').textContent = p.title;
            document.getElementById('modal-desc').textContent = p.desc;
            modal.hidden = false;
        });

        content.append(h3, cityP, descP);
        card.append(img, content, delBtn);
        grid.appendChild(card);
    });
}

function filterAndRender() {
    const query = searchInput.value.toLowerCase();
    const city = filterCity.value;

    filtered = projects.filter(p => {
        const matchCity = city === 'all' || p.city === city;
        const matchSearch = p.title.toLowerCase().includes(query);
        return matchCity && matchSearch;
    });
    renderCards(filtered);
}

// input - живой поиск
searchInput.addEventListener('input', filterAndRender);
// keydown - поиск по нажатию Enter
searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') filterAndRender();
});
filterCity.addEventListener('change', filterAndRender);

function validateAddForm() {
    const title = document.getElementById('title').value.trim();
    const desc = document.getElementById('desc').value.trim();
    const photo = document.getElementById('photo').value.trim();
    submitBtn.disabled = !(title.length > 1 && desc.length > 2 && photo.length > 5);
}
addForm.addEventListener('input', validateAddForm);

addForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const title = document.getElementById('title').value.trim();
    const city = document.getElementById('city').value;
    const desc = document.getElementById('desc').value.trim();
    const photo = document.getElementById('photo').value.trim();

    if (!title || !desc || !photo) {
        formMsg.textContent = "Заполните все поля!";
        formMsg.className = "form-msg error";
    } else {
        const newProject = { id: Date.now(), title, city, desc, img: photo };
        projects.push(newProject);
        filterAndRender();
        addForm.reset();
        validateAddForm();
        formMsg.textContent = "Карточка добавлена!";
        formMsg.className = "form-msg success";
    }
});

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    if (document.body.classList.contains('dark-theme')) {
        themeToggle.textContent = 'Светлая тема';
    } else {
        themeToggle.textContent = 'Тёмная тема';
    }
});

modalClose.addEventListener('click', () => modal.hidden = true);
modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.hidden = true;
});
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) modal.hidden = true;
});

document.querySelectorAll('.stats-table tbody tr').forEach(row => {
    row.addEventListener('click', (e) => {
        if (e.target.tagName.toLowerCase() === 'button') return;
        row.classList.toggle('selected');
    });
});

document.querySelectorAll('.row-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (btn.textContent === 'Показать') {
            btn.textContent = 'Скрыть';
        } else {
            btn.textContent = 'Показать';
        }
    });
});

// Валидация контактной формы
const contactForm = document.getElementById('contact-form');
const contactMsg = document.getElementById('contact-msg');
const contactSubmit = document.getElementById('contact-submit');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const agree = document.getElementById('agree').checked;
        const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

        if (name.length < 2 || !emailOk || !agree) {
            contactMsg.textContent = "Проверьте поля: имя, email и согласие.";
            contactMsg.className = "form-msg error";
        } else {
            contactMsg.textContent = "Сообщение отправлено!";
            contactMsg.className = "form-msg success";
            contactForm.reset();
        }
    });
}

filterAndRender();
