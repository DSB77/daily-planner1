document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("addTaskForm");
  const tasksContainer = document.getElementById("tasksContainer");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const titleInput = document.getElementById("taskTitle");
    const descInput = document.getElementById("taskDesc");

    const title = titleInput.value.trim();
    const desc = descInput.value.trim();

    if (!title) {
      alert("Введите название задачи!");
      return;
    }

    const taskCard = document.createElement("div");
    taskCard.classList.add("task-card");

    const taskTitle = document.createElement("h3");
    taskTitle.textContent = title;

    const taskDesc = document.createElement("p");
    taskDesc.textContent = desc || "Без описания";

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Удалить";
    deleteBtn.classList.add("delete-btn");

    // 🧹 Плавное удаление без "висячего" текста
    deleteBtn.addEventListener("click", () => {
      const cardHeight = taskCard.scrollHeight;
      taskCard.style.height = cardHeight + "px"; // зафиксировать текущую высоту
      taskCard.style.overflow = "hidden"; // скрыть содержимое за рамками
      taskCard.style.transition = "height 0.35s ease, opacity 0.3s ease, transform 0.3s ease";

      requestAnimationFrame(() => {
        taskCard.style.opacity = "0";
        taskCard.style.transform = "translateY(-5px)";
        taskCard.style.height = "0px";
      });

      // Удаляем элемент после окончания анимации
      setTimeout(() => taskCard.remove(), 400);
    });

    taskCard.append(taskTitle, taskDesc, deleteBtn);
    tasksContainer.appendChild(taskCard);

    // Плавное появление карточки
    requestAnimationFrame(() => {
      taskCard.style.opacity = "1";
      taskCard.style.transform = "translateY(0)";
    });

    form.reset();
  });
});
