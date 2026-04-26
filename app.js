console.log("app.js подключился");
let classes = [];

function addClass() {
    const className = document.getElementById("className").value.trim();
    const five = Number(document.getElementById("five").value);
    const four = Number(document.getElementById("four").value);
    const three = Number(document.getElementById("three").value);
    const two = Number(document.getElementById("two").value);

    if (!className) {
        alert("Введите класс");
        return;
    }

    if ([five, four, three, two].some(n => n < 0)) {
        alert("Количество оценок не может быть отрицательным");
        return;
    }

    const total = five + four + three + two;

    if (total === 0) {
        alert("Нельзя считать: учеников нет");
        return;
    }

    const quality = (five + four) / total * 100;
    const learning = (five + four + three) / total * 100;

    let level = "высокий";
    if (quality < 50) level = "низкий";
    else if (quality <= 70) level = "средний";

    const item = { className, total, five, four, three, two, quality, learning, level };

    classes.push(item);
    saveData();
    updateUI();
    clearInputs();
}

function getAnalysis(item) {
    let text = "";

    if (item.quality < 50) {
        text += "Качество знаний низкое. Рекомендуется коррекционная работа. ";
    } else if (item.quality <= 70) {
        text += "Качество знаний на среднем уровне. Есть потенциал для повышения результата. ";
    } else {
        text += "Качество знаний высокое. Результат хороший. ";
    }

    if (item.two > 0) {
        text += "Есть обучающиеся с неудовлетворительными отметками. ";
    }

    if (item.learning === 100) {
        text += "Обученность составляет 100%.";
    }

    return text;
}

function updateUI() {
    updateAnalysis();
    updateList();
    updateStats();
}

function updateAnalysis() {
    const last = classes[classes.length - 1];

    if (!last) {
        document.getElementById("analysis").innerHTML = "🟡 Добавьте класс, чтобы увидеть автоанализ";
        return;
    }

    document.getElementById("analysis").innerHTML = `
        <b>🧠 Автоанализ</b><br><br>
        📌 Класс: ${last.className}<br>
        📊 Качество: ${last.quality.toFixed(2)}%<br>
        🎓 Обученность: ${last.learning.toFixed(2)}%<br><br>
        💡 ${getAnalysis(last)}
    `;
}

function updateList() {
    const list = document.getElementById("classList");
    list.innerHTML = "";

    classes.forEach(item => {
        let levelClass = "level-high";
        if (item.level === "средний") levelClass = "level-mid";
        if (item.level === "низкий") levelClass = "level-low";

        list.innerHTML += `
            <div class="class-item ${levelClass}">
                <b>${item.className}</b><br>
                Всего: ${item.total}<br>
                Качество: ${item.quality.toFixed(2)}%<br>
                Обученность: ${item.learning.toFixed(2)}%<br>
                Уровень: ${item.level}
            </div>
        `;
    });
}

function updateStats() {
    const stats = document.getElementById("stats");

    if (classes.length === 0) {
        stats.innerHTML = "Статистика появится после расчёта.";
        return;
    }

    const best = classes.reduce((a, b) => a.quality > b.quality ? a : b);
    const avgQuality = classes.reduce((sum, item) => sum + item.quality, 0) / classes.length;
    const avgLearning = classes.reduce((sum, item) => sum + item.learning, 0) / classes.length;

    stats.innerHTML = `
        <b>📊 Общая статистика</b><br><br>
        Классов обработано: ${classes.length}<br>
        Лучший класс: ${best.className} (${best.quality.toFixed(2)}%)<br>
        Среднее качество: ${avgQuality.toFixed(2)}%<br>
        Средняя обученность: ${avgLearning.toFixed(2)}%
    `;
}

function clearInputs() {
    document.getElementById("className").value = "";
    document.getElementById("five").value = "";
    document.getElementById("four").value = "";
    document.getElementById("three").value = "";
    document.getElementById("two").value = "";
}

function clearAll() {
    if (!confirm("Очистить все данные?")) return;

    classes = [];
    saveData();
    updateUI();
}

function toggleTheme() {
    document.body.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");
    localStorage.setItem("teacherHelperTheme", isDark ? "dark" : "light");

    document.querySelector(".theme-btn").textContent =
        isDark ? "☀️ Светлая тема" : "🌙 Тёмная тема";
}

function saveData() {
    localStorage.setItem("teacherHelperData", JSON.stringify(classes));
}

function loadData() {
    const saved = localStorage.getItem("teacherHelperData");
    const savedTheme = localStorage.getItem("teacherHelperTheme");

    if (saved) {
        classes = JSON.parse(saved);
    }

    if (savedTheme === "dark") {
        document.body.classList.add("dark");
        document.querySelector(".theme-btn").textContent = "☀️ Светлая тема";
    }

    updateUI();
}

loadData();