// ===============================
// ПР4. Переключатель темы
// ===============================
const themeButton = document.getElementById('themeBtn');

themeButton.addEventListener('click', function() {
    document.body.classList.toggle('dark-theme');

    if (document.body.classList.contains('dark-theme')) {
        themeButton.textContent = '☀️ Светлая тема';
    } else {
        themeButton.textContent = '🌙 Темная тема';
    }
});


// ===============================
// ПР9. Темы теперь приходят с сервера
// ===============================
let allArticles = [];


// ===============================
// Функция рендеринга
// ===============================
const postsContainer = document.getElementById('postsContainer');

function renderArticles(articlesArray) {
    // очищаем контейнер чтобы статьи не дублировались
    postsContainer.innerHTML = '';

    if (articlesArray.length === 0) {
        postsContainer.innerHTML = '<p class="no-results">Ничего не найдено 😢</p>';
        return;
    }

    articlesArray.forEach(article => {
        // если у темы есть картинка - добавляем figure
        let imageHtml = '';
        if (article.image != '') {
            imageHtml = `
                <figure>
                    <img src="${article.image}" alt="${article.title}">
                    <figcaption>${article.imageCaption}</figcaption>
                </figure>
            `;
        }

        // дата есть не у всех тем
        let dateHtml = '';
        if (article.date) {
            dateHtml = `<p>Год: <time datetime="${article.isoDate}">${article.date}</time></p>`;
        }

        const articleHtml = `
            <article>
                <header>
                    <h3>${article.id}. ${article.title}</h3>
                    ${dateHtml}
                </header>
                ${imageHtml}
                <p class="article-text short">${article.text}</p>
                <button class="read-more-btn">Читать далее</button>
                <footer>
                    <p>Теги: ${article.tags}</p>
                    <button class="like-btn">❤️ Понятно (<span class="like-count">0</span>)</button>
                </footer>
            </article>
        `;

        postsContainer.insertAdjacentHTML('beforeend', articleHtml);
    });

    // кнопки создаются заново при каждом рендере,
    // поэтому обработчики тоже надо вешать заново
    addLikeButtons();
    addReadMoreButtons();
}


// ===============================
// ПР4. Лайки
// ===============================
function addLikeButtons() {
    const likeButtons = document.querySelectorAll('.like-btn');

    likeButtons.forEach(function(button) {
        button.addEventListener('click', function() {
            const countSpan = button.querySelector('.like-count');
            let currentLikes = parseInt(countSpan.textContent);
            currentLikes++;
            countSpan.textContent = currentLikes;

            button.style.backgroundColor = '#e74c3c';
            button.style.color = 'white';
        });
    });
}


// ===============================
// ПР4. Читать далее / Свернуть
// ===============================
function addReadMoreButtons() {
    const readMoreButtons = document.querySelectorAll('.read-more-btn');

    readMoreButtons.forEach(function(btn) {
        btn.addEventListener('click', function() {
            const textBlock = btn.previousElementSibling;
            textBlock.classList.toggle('short');

            if (textBlock.classList.contains('short')) {
                btn.textContent = 'Читать далее';
            } else {
                btn.textContent = 'Свернуть';
            }
        });
    });
}

// загрузка тем с сервера
async function loadArticlesFromServer() {
    try {
        const response = await fetch('/api/posts');
        allArticles = await response.json();
        renderArticles(allArticles);
    } catch (error) {
        console.error('Не удалось загрузить статьи с сервера:', error);
        postsContainer.innerHTML = '<p>Ошибка соединения с сервером. Попробуйте позже.</p>';
    }
}

loadArticlesFromServer();


// ===============================
// ПР5. Живой поиск (заголовок + текст + теги)
// ===============================
const searchInput = document.getElementById('searchInput');

/* первый вариант, искал только по заголовку
searchInput.addEventListener('input', function(event) {
    const searchText = event.target.value.toLowerCase().trim();
    const filteredArticles = initialArticles.filter(article => {
        return article.title.toLowerCase().includes(searchText);
    });
    renderArticles(filteredArticles);
});
*/

searchInput.addEventListener('input', function(event) {
    const searchText = event.target.value.toLowerCase().trim();

    const filteredArticles = allArticles.filter(article => {
        const inTitle = article.title.toLowerCase().includes(searchText);
        const inText = article.text.toLowerCase().includes(searchText);
        const inTags = article.tags.toLowerCase().includes(searchText);

        return inTitle || inText || inTags;
    });

    renderArticles(filteredArticles);
});


// ===============================
// ПР7. Форма добавления темы
// ===============================
const addForm = document.getElementById('addArticleForm');
const postTitleInput = document.getElementById('postTitle');
const postTextInput = document.getElementById('postText');
const postTagsInput = document.getElementById('postTags');

addForm.addEventListener('submit', async function(event) {
    event.preventDefault();

    const titleValue = postTitleInput.value.trim();
    const textValue = postTextInput.value.trim();
    const tagsValue = postTagsInput.value.trim() || "#ядерная_физика";

    if (titleValue.length < 5 || textValue.length < 10) {
        alert('Пожалуйста, заполните заголовок (от 5 симв.) и текст (от 10 симв.)!');
        return;
    }

    const today = new Date();
    const formattedDate = today.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' });
    const isoDate = today.toISOString().split('T')[0];

    const articleData = {
        title: titleValue,
        date: formattedDate,
        isoDate: isoDate,
        text: textValue,
        tags: tagsValue
    };

    try {
        const response = await fetch('/api/posts', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(articleData)
        });

        if (response.ok) {
            const createdArticle = await response.json();

            allArticles.push(createdArticle);
            renderArticles(allArticles);

            addForm.reset();
        } else {
            alert('Ошибка при сохранении статьи на сервере.');
        }
    } catch (error) {
        console.error('Сетевая ошибка:', error);
    }
});
