const MAX_USERS = 5;
const API_URL = 'https://randomuser.me/api/';

const list = document.getElementById('users');
const button = document.getElementById('btn-load');
const status = document.getElementById('status');

function addLine(card, label, value, className) {
	const p = document.createElement('p');
	if (className) p.className = className;
	p.textContent = label + ': ' + value;
	card.appendChild(p);
}

function createCard(user) {
	const card = document.createElement('div');
	card.className = 'user';

	const img = document.createElement('img');
	img.src = user.picture.large;
	img.alt = user.name.first + ' ' + user.name.last;
	card.appendChild(img);

	addLine(card, 'Ім’я', user.name.first + ' ' + user.name.last, 'name');
	addLine(card, 'Телефон', user.cell, 'phone');
	addLine(card, 'Місто', user.location.city);
	addLine(card, 'Країна', user.location.country);
	addLine(card, 'Індекс', user.location.postcode);
	addLine(card, 'Email', user.email);

	return card;
}

button.addEventListener('click', function () {
	button.disabled = true;
	status.textContent = 'Завантаження...';

	fetch(API_URL)
		.then(function (response) {
			if (!response.ok) throw new Error('HTTP ' + response.status);
			return response.json();
		})
		.then(function (data) {
			const user = data.results[0];

			list.prepend(createCard(user));

			while (list.children.length > MAX_USERS) {
				list.lastElementChild.remove();
			}

			status.textContent = 'Успіх!';
		})
		.catch(function (error) {
			status.textContent = 'Помилка: ' + error.message;
		})
		.finally(function () {
			button.disabled = false;
		});
});
