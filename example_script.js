// ===== ПР4: Переключение темы (оставляем) =====
const themeButton = document.getElementById('themeBtn');

themeButton.addEventListener('click', function() {
    document.body.classList.toggle('dark-theme');

    if (document.body.classList.contains('dark-theme')) {
        themeButton.textContent = '☀️ Светлая тема';
    } else {
        themeButton.textContent = '🌙 Темная тема';
    }
});

/* ===== ПР4: старый код лайков и "Читать далее" (статьи теперь создает JS) =====
const likeButtons = document.querySelectorAll('.like-btn');
likeButtons.forEach(function(button) { ... });

const readMoreButtons = document.querySelectorAll('.read-more-btn');
readMoreButtons.forEach(function(btn) { ... });
*/

// ===== Задание 1. Шаг 1: Имитация базы данных статей =====
const initialArticles = [
    {
        id: 1,
        title: "Магия Горного Алтая",
        date: "15 сентября 2026",
        isoDate: "2026-09-15",
        text: "В этой статье я расскажу о нашем недельном походе к подножию Белухи. Мы прошли более 50 километров по красивейшим местам...",
        tags: "#алтай #поход #путешествия"
    },
    {
        id: 2,
        title: "Выходные в Калининграде",
        date: "10 сентября 2026",
        isoDate: "2026-09-10",
        text: "Калининград встретил нас европейской архитектурой и запахом моря. Балтийская коса — обязательное место к посещению...",
        tags: "#калининград #балтика"
    },
    {
        id: 3,
        title: "Осенний Дагестан и каньоны",
        date: "05 сентября 2026",
        isoDate: "2026-09-05",
        text: "Сулакский каньон поражает своими масштабами. Бирюзовая вода реки Сулак и огромные скалы оставляют неизгладимое впечатление...",
        tags: "#дагестан #каньон #кавказ"
    }
];

// ===== Задание 1. Шаг 2: Функция рендеринга =====
const postsContainer = document.getElementById('postsContainer');

function renderArticles(articlesArray) {
    // Очищаем контейнер перед каждым рендером, чтобы статьи не дублировались
    postsContainer.innerHTML = '';

    // Если ничего не найдено, выводим сообщение
    if (articlesArray.length === 0) {
        postsContainer.innerHTML = '<p class="no-results">Ничего не найдено 😢</p>';
        return;
    }

    // Проходим циклом по каждому объекту в массиве
    articlesArray.forEach(article => {
        // Создаем HTML-шаблон для карточки статьи
        const articleHtml = `
            <article>
                <header>
                    <h3>${article.title}</h3>
                    <p>Опубликовано: <time datetime="${article.isoDate}">${article.date}</time></p>
                </header>
                <p>${article.text}</p>
                <footer>
                    <p>Теги: ${article.tags}</p>
                </footer>
            </article>
        `;

        // Вставляем сгенерированный HTML внутрь контейнера
        postsContainer.insertAdjacentHTML('beforeend', articleHtml);
    });
}

// Запускаем первичный рендер при загрузке страницы
renderArticles(initialArticles);

// ===== Задание 2: Живой поиск (только по заголовку) =====
const searchInput = document.getElementById('searchInput');

/*
searchInput.addEventListener('input', function(event) {
    const searchText = event.target.value.toLowerCase().trim();

    const filteredArticles = initialArticles.filter(article => {
        return article.title.toLowerCase().includes(searchText);
    });

    renderArticles(filteredArticles);
});
*/

// ===== Задание 3: Поиск по заголовку, тексту и тегам =====
searchInput.addEventListener('input', function(event) {
    const searchText = event.target.value.toLowerCase().trim();

    const filteredArticles = initialArticles.filter(article => {
        const inTitle = article.title.toLowerCase().includes(searchText);
        const inText = article.text.toLowerCase().includes(searchText);
        const inTags = article.tags.toLowerCase().includes(searchText);

        // Если текст найден хотя бы в одном из мест — статья проходит фильтр
        return inTitle || inText || inTags;
    });

    renderArticles(filteredArticles);
});
