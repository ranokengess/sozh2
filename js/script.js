const KEY = "soozh2PlannerTasks";

let tasks = [
    {
        id: 1,
        name: "JavaScript практикалық жұмыс",
        subject: "Веб-бағдарламалау",
        deadline: "2026-12-03",
        completed: false
    },
    {
        id: 2,
        name: "English Grammar",
        subject: "Ағылшын тілі",
        deadline: "2026-12-04",
        completed: true
    },
    {
        id: 3,
        name: "Cisco тапсырмасы",
        subject: "Компьютерлік желілер",
        deadline: "2026-12-05",
        completed: false
    }
];

// Сақталған деректерді қалпына келтіру
try {
    const saved = JSON.parse(localStorage.getItem(KEY));

    if (Array.isArray(saved)) {
        tasks = saved;
    }
} catch (error) {
    console.error("Деректерді оқу қатесі", error);
}

// DOM элементтері
const form = document.getElementById("taskForm");
const taskName = document.getElementById("taskName");
const subject = document.getElementById("subject");
const deadline = document.getElementById("deadline");
const taskList = document.getElementById("taskList");
const search = document.getElementById("search");
const filter = document.getElementById("filter");
const message = document.getElementById("message");

// Деректерді сақтау
function saveTasks() {
    localStorage.setItem(KEY, JSON.stringify(tasks));
}

// Тапсырмаларды көрсету
function renderTasks() {
    taskList.innerHTML = "";

    const completedCount = tasks.filter(
        task => task.completed
    ).length;

    document.getElementById("total").textContent =
        tasks.length;

    document.getElementById("completed").textContent =
        completedCount;

    document.getElementById("remaining").textContent =
        tasks.length - completedCount;

    const query = search.value.toLowerCase().trim();

    let visibleTasks = tasks.filter(task =>
        task.name.toLowerCase().includes(query) ||
        task.subject.toLowerCase().includes(query)
    );

    if (filter.value === "completed") {
        visibleTasks = visibleTasks.filter(
            task => task.completed
        );
    }

    if (filter.value === "pending") {
        visibleTasks = visibleTasks.filter(
            task => !task.completed
        );
    }

    if (visibleTasks.length === 0) {
        taskList.textContent = "Тапсырмалар табылмады";
    }

    visibleTasks.forEach(task => {
        const card = document.createElement("article");
        card.className = "task";

        if (task.completed) {
            card.classList.add("done");
        }

        const title = document.createElement("h3");
        title.textContent = task.name;

        const info = document.createElement("p");
        info.textContent =
            task.subject + " | Мерзімі: " + task.deadline;

        const status = document.createElement("p");
        status.textContent = task.completed
            ? "Мәртебесі: Орындалған"
            : "Мәртебесі: Орындалмаған";

        const toggleButton = document.createElement("button");
        toggleButton.textContent = task.completed
            ? "Орындалмады"
            : "Орындалды";

        toggleButton.addEventListener("click", () => {
            task.completed = !task.completed;
            saveTasks();
            renderTasks();
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Жою";
        deleteButton.className = "delete";

        deleteButton.addEventListener("click", () => {
            tasks = tasks.filter(item => item.id !== task.id);
            saveTasks();
            renderTasks();
        });

        card.append(
            title,
            info,
            status,
            toggleButton,
            deleteButton
        );

        taskList.appendChild(card);
    });
}

// Жаңа тапсырма қосу
form.addEventListener("submit", event => {
    event.preventDefault();

    const nameValue = taskName.value.trim();
    const subjectValue = subject.value.trim();
    const deadlineValue = deadline.value;

    if (!nameValue || !subjectValue || !deadlineValue) {
        message.textContent = "Барлық өрістерді толтырыңыз!";
        message.className = "error";
        return;
    }

    const newTask = {
        id: Date.now(),
        name: nameValue,
        subject: subjectValue,
        deadline: deadlineValue,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();
    form.reset();

    search.value = "";
    filter.value = "all";

    renderTasks();

    message.textContent = "Тапсырма сәтті қосылды!";
    message.className = "success";
});

// Іздеу және сүзгілеу
search.addEventListener("input", renderTasks);
filter.addEventListener("change", renderTasks);

// Бастапқы көрсету
renderTasks();