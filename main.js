// 1. Ваша база данных (вопросы и ответы)
const qaDataset = [
    {
        question: "В каком году зародилась историческая поэзия?",
        answer: "Историческая поэзия как самостоятельное направление начала оформляться в глубокой древности, но её расцвет связывают с античным периодом и эпохой средневекового эпоса.",
    },
    {
        question: "Что такое аффинные преобразования?",
        answer: "Это взаимно однозначные отображения плоскости или пространства на себя, при которых прямые переходят в прямые.",
    },
    {
        question: "Как оптимизировать Telegram Mini App?",
        answer: "Использовать легковесные библиотеки, настроить кэширование, минимизировать размер бандла и оптимизировать запросы к API.",
    },
];

function smartSearch() {
    // Получаем запрос от пользователя
    const query = prompt(
        "Введите поисковый запрос (например: историческая поэзия):",
    );

    // Если пользователь нажал "Отмена" или ничего не ввел
    if (query === null || query.trim() === "") {
        console.log("Поиск отменен или введен пустой запрос.");
        return;
    }

    // Приводим запрос к нижнему регистру для гибкого поиска
    const cleanQuery = query.toLowerCase().trim();

    // Фильтруем массив: ищем совпадения в тексте вопроса
    const results = qaDataset.filter((item) =>
        item.question.toLowerCase().includes(cleanQuery),
    );

    // Создаем контейнер в самом верху страницы (DOM)
    let container = document.getElementById("search-results-container");
    if (!container) {
        container = document.createElement("div");
        container.id = "search-results-container";
        // Стилизуем, чтобы результаты выделялись вверху страницы
        container.style.cssText =
            "position: fixed; bottom: 0; left: 0; width: 100%; z-index: 99999; font-family: sans-serif; box-sizing: border-box;";
        document.body.insertBefore(container, document.body.firstChild);
        let cancel = document.createElement("p");
        cancel.textContent = "X";
        cancel.style.cssText =
            "position: absolute; top: 10px; right: 10px; cursor: pointer; font-weight: bold;";
        container.appendChild(cancel);
        cancel.addEventListener("click", () => {
            container.style.display = "none";
        });
    }

    // 3. Отображение результатов
    if (results.length > 0) {
        // Если варианты найдены, выводим каждый в теге <p>
        results.forEach((item) => {
            const p = document.createElement("p");
            p.style.margin = "8px 0";
            p.innerHTML = `Вопрос: ${item.question} <br> Ответ: ${item.answer}`;
            container.appendChild(p);
        });

        // Дублируем в консоль для удобства отладки
        console.log(`Найдено вариантов: ${results.length}`, results);
    } else {
        // Если ничего не найдено
        const p = document.createElement("p");
        p.style.color = "red";
        p.textContent = "Такого вопроса не найдено";
        container.appendChild(p);

        console.log("Такого вопроса не найдено");
    }
}

smartSearch();
