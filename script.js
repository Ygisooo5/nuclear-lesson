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
// ПР5. "База данных" тем урока
// ===============================
let initialArticles = JSON.parse(localStorage.getItem('myBlogPosts')) || [
    {
        id: 1,
        title: "Открытие радиоактивности",
        date: "1896 год",
        isoDate: "1896",
        image: "img/radiation.svg",
        imageCaption: "Рис. 1. Проникающая способность α-, β- и γ-излучения",
        text: "В 1896 году французский физик Анри Беккерель обнаружил, что соли урана сами по себе испускают невидимое излучение, которое засвечивает фотопластинку, завернутую в черную бумагу. Это явление назвали радиоактивностью. Позже Мария и Пьер Кюри открыли новые радиоактивные элементы — полоний и радий. Резерфорд выяснил, что излучение неоднородно и состоит из трех видов: α-лучи (ядра атомов гелия, заряжены положительно), β-лучи (поток электронов) и γ-лучи (электромагнитное излучение, заряда не имеет). У них разная проникающая способность: α-частицы задерживает лист бумаги, β-частицы — слой алюминия в несколько миллиметров, а γ-излучение ослабляет только толстый слой свинца или бетона.",
        tags: "#радиоактивность #беккерель #кюри #альфа #бета #гамма"
    },
    {
        id: 2,
        title: "Модель атома. Опыт Резерфорда",
        date: "1911 год",
        isoDate: "1911",
        image: "img/rutherford.svg",
        imageCaption: "Рис. 2. Схема опыта Резерфорда по рассеянию α-частиц",
        text: "Сначала Томсон предложил модель атома в виде положительно заряженного шара, в который вкраплены электроны («пудинг с изюмом»). Чтобы проверить ее, Резерфорд обстреливал α-частицами тонкую золотую фольгу. Большинство частиц проходили через фольгу почти не отклоняясь, но некоторые отклонялись на большие углы, а редкие даже отлетали назад. Из этого Резерфорд сделал вывод, что почти вся масса и весь положительный заряд атома сосредоточены в очень маленьком ядре (размером порядка 10⁻¹⁴–10⁻¹⁵ м), а электроны движутся вокруг него. Сам атом примерно в десятки тысяч раз больше ядра. Такую модель называют планетарной.",
        tags: "#резерфорд #томсон #модель_атома #ядро"
    },
    {
        id: 3,
        title: "Состав атомного ядра. Изотопы",
        date: "1919–1932",
        isoDate: "1932",
        image: "img/nucleus.svg",
        imageCaption: "Рис. 3. Ядро гелия состоит из двух протонов и двух нейтронов",
        text: "В 1919 году Резерфорд, бомбардируя ядра азота α-частицами, открыл протон — ядро атома водорода. В 1932 году Джеймс Чедвик открыл нейтрон — частицу без заряда с массой чуть больше массы протона. В том же году Д. Иваненко и В. Гейзенберг предложили протонно-нейтронную модель ядра. Протоны и нейтроны вместе называют нуклонами. Число протонов Z называется зарядовым числом (оно равно порядковому номеру в таблице Менделеева), а общее число нуклонов A — массовым числом. Число нейтронов N = A − Z. Ядра одного элемента с одинаковым Z, но разным числом нейтронов называют изотопами, например уран-235 и уран-238.",
        tags: "#протон #нейтрон #нуклон #изотопы #чедвик"
    },
    {
        id: 4,
        title: "Ядерные силы и энергия связи",
        date: "",
        isoDate: "",
        image: "",
        imageCaption: "",
        text: "Протоны в ядре отталкиваются друг от друга, но ядро не разлетается. Значит, между нуклонами действуют особые ядерные силы притяжения. Они намного сильнее электрических, но действуют только на очень маленьких расстояниях (около 10⁻¹⁵ м). Масса ядра всегда меньше суммы масс протонов и нейтронов, из которых оно состоит. Эту разницу называют дефектом масс: Δm = Z·mp + N·mn − Mя. По формуле Эйнштейна E = Δm·c² можно найти энергию связи — это энергия, которая нужна, чтобы разделить ядро на отдельные нуклоны.",
        tags: "#ядерные_силы #энергия_связи #дефект_масс #эйнштейн"
    },
    {
        id: 5,
        title: "Закон радиоактивного распада",
        date: "",
        isoDate: "",
        image: "img/half-life.svg",
        imageCaption: "Рис. 4. За каждый период полураспада число ядер уменьшается вдвое",
        text: "Радиоактивный распад — это самопроизвольное превращение одних ядер в другие. Нельзя сказать, когда распадется конкретное ядро, но для большого числа ядер работает закон: за определенное время распадается половина имеющихся ядер. Это время называют периодом полураспада T. Закон записывается так: N = N₀ · 2^(−t/T), где N₀ — начальное число ядер, N — число нераспавшихся ядер через время t. У разных изотопов период полураспада очень разный: у радона-222 около 3,8 суток, у углерода-14 около 5700 лет, а у урана-238 примерно 4,5 миллиарда лет.",
        tags: "#распад #период_полураспада #закон"
    },
    {
        id: 6,
        title: "Деление ядер урана",
        date: "1938 год",
        isoDate: "1938",
        image: "img/fission.svg",
        imageCaption: "Рис. 5. Деление ядра урана-235 при захвате нейтрона",
        text: "В 1938 году немецкие ученые О. Ган и Ф. Штрассман обнаружили, что при облучении урана нейтронами образуются элементы из середины таблицы Менделеева, например барий. Ядро урана-235, поглотив нейтрон, становится неустойчивым, вытягивается и разрывается на два осколка. При этом вылетают 2–3 новых нейтрона и выделяется примерно 200 МэВ энергии. Большая часть этой энергии — кинетическая энергия осколков, которые разлетаются под действием кулоновского отталкивания.",
        tags: "#деление #уран #нейтрон #ган"
    },
    {
        id: 7,
        title: "Цепная реакция",
        date: "",
        isoDate: "",
        image: "img/chain.svg",
        imageCaption: "Рис. 6. Схема развития цепной реакции",
        text: "Нейтроны, которые вылетают при делении одного ядра, могут вызвать деление соседних ядер, те — следующих, и так далее. Это называется цепной реакцией. Для ее описания вводят коэффициент размножения нейтронов k — отношение числа нейтронов в следующем поколении к числу в предыдущем. Если k = 1, реакция идет с постоянной скоростью (управляемая реакция), если k > 1 — число делений быстро растет и может произойти взрыв, если k < 1 — реакция затухает. Цепная реакция возможна, только если масса урана не меньше критической, иначе слишком много нейтронов вылетает наружу.",
        tags: "#цепная_реакция #критическая_масса #коэффициент_размножения"
    },
    {
        id: 8,
        title: "Ядерный реактор и термоядерный синтез",
        date: "1954 год",
        isoDate: "1954",
        image: "",
        imageCaption: "",
        text: "Ядерный реактор — это устройство, в котором поддерживается управляемая цепная реакция. Его основные части: ядерное топливо (уран), замедлитель нейтронов (графит или вода), теплоноситель и регулирующие стержни из кадмия или бора, которые поглощают лишние нейтроны. Первая в мире атомная электростанция была запущена в 1954 году в городе Обнинске. Еще больше энергии выделяется при термоядерном синтезе — слиянии легких ядер, например дейтерия и трития в ядро гелия. Такие реакции идут при температурах в миллионы градусов и являются источником энергии Солнца и звезд.",
        tags: "#реактор #аэс #обнинск #термоядерный_синтез"
    }
];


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

// первый рендер при загрузке
renderArticles(initialArticles);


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

    const filteredArticles = initialArticles.filter(article => {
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

addForm.addEventListener('submit', function(event) {
    // отменяем перезагрузку страницы
    event.preventDefault();

    const titleValue = postTitleInput.value.trim();
    const textValue = postTextInput.value.trim();
    const tagsValue = postTagsInput.value.trim() || "#ядерная_физика";

    if (titleValue.length < 5) {
        alert('Ошибка: Заголовок статьи должен быть не короче 5 символов!');
        return;
    }

    if (textValue.length < 20) {
        alert('Ошибка: Описание слишком короткое. Расскажите подробнее (минимум 20 символов)!');
        return;
    }

    const today = new Date();
    const formattedDate = today.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' });
    const isoDate = today.toISOString().split('T')[0];

    const newArticle = {
        id: initialArticles.length + 1,
        title: titleValue,
        date: formattedDate,
        isoDate: isoDate,
        image: "",
        imageCaption: "",
        text: textValue,
        tags: tagsValue
    };

    initialArticles.unshift(newArticle);
    localStorage.setItem('myBlogPosts', JSON.stringify(initialArticles));

    renderArticles(initialArticles);

    addForm.reset();
});
