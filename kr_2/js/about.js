   // асинхронная функция для загрузки данных и отображения страницы
async function loadAbout() {
  // получаем контейнер для вставки
  let node_for_insert = document.getElementById("about-content");

  // загружаем данные студента
  let responce_student = await fetch("data/student.json");
  let student = await responce_student.json();

  // загружаем данные программы
  let responce_program = await fetch("data/program.json");
  let program = await responce_program.json();

  // выводим в консоль для отладки (как в примерах)
  console.log("student:", student);
  console.log("program:", program);

  // формируем HTML для карточки студента
  let html = `
    <section class="section" id="student">
      <h2>О студенте</h2>
      <div class="person student-card">
        <div class="avatar"><img src="${student.photo}" alt="${student.fio}"></div>
        <div class="person-info">
          <h3>${student.fio}</h3>
          <p>Группа: ${student.group}</p>
          <p>Email: <a href="mailto:${student.email}">${student.email}</a></p>
          <div class="links">
            <a class="btn btn-secondary" href="${student.control2}" target="_blank" rel="noopener">Контрольная №2</a>
          </div>
        </div>
      </div>
    </section>
  `;

  // добавляем блок с информацией о программе
  html += `
    <section class="section" id="program">
      <h2>Образовательная программа</h2>
      <p class="section-intro">
        <strong>${program.name}</strong>. ${program.description}
      </p>
      <p><a class="btn" href="${program.url}" target="_blank" rel="noopener">Сайт образовательной программы</a></p>
    </section>
  `;

  // добавляем карточку руководителя
  html += `
    <section class="section">
      <h2>Академический руководитель программы</h2>
      <div class="person">
        <div class="person-info">
          <h3>${program.director.fio}</h3>
          <p>Email: <a href="mailto:${program.director.email}">${program.director.email}</a></p>
          <p><a href="${program.director.page}" target="_blank" rel="noopener">Личная страница</a></p>
        </div>
      </div>
    </section>
  `;

  // добавляем карточку менеджера
  html += `
    <section class="section">
      <h2>Менеджер программы</h2>
      <div class="person">
        <div class="person-info">
          <h3>${program.manager.fio}</h3>
          <p>Email: <a href="mailto:${program.manager.email}">${program.manager.email}</a></p>
          <p><a href="${program.manager.page}" target="_blank" rel="noopener">Личная страница</a></p>
        </div>
      </div>
    </section>
  `;

  // вставляем весь HTML в контейнер
  node_for_insert.innerHTML = html;
}

// вызываем функцию после загрузки страницы
loadAbout();
