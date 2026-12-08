// асинхронная функция для загрузки данных и отображения страницы
async function loadClasses() {
  let res = await fetch('data/classes.json');
  let classes = await res.json();

  let html = classes.map(c => `
    <article class="card">
      <div class="card-image"><img src="${c.image}" alt="${c.title}"></div>
      <div class="card-body">
        <h3>${c.title}</h3>
        <p>${c.description}</p>
        <ul class="card-meta">
          <li>${c.duration} мин</li>
          <li>${c.level}</li>
          <li>${c.trainer}</li>
        </ul>
        <a class="btn" href="booking.html?class=${encodeURIComponent(c.title)}">Записаться</a>
      </div>
    </article>
  `).join('');

  document.getElementById('classes-grid').innerHTML = html;
}

loadClasses();
