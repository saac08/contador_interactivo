let btnAdd = document.getElementById('btn-add');
let btnSubstract = document.getElementById('btn-substract');
let btnRestore = document.getElementById('btn-restore');
let counterText = document.getElementById('counter-text');
let toast = document.getElementById('toast-message');

let counter = 0;

if (btnAdd) {
	btnAdd.addEventListener('click', () => {
		counter += 1;
		toast.classList.remove('visible');
		counterText.innerHTML = `${counter}`;
	});
}

if (btnRestore) {
	btnRestore.addEventListener('click', () => {
		counter = 0;
		showToast('restore');
		counterText.innerHTML = `${counter}`;
	});
}

if (btnSubstract) {
	btnSubstract.addEventListener('click', () => {
		if (counter === 0) {
			showToast('error');
			counter = 0;
		} else {
			counter -= 1;
		}
		counterText.innerText = `${counter}`;
	});
}

function showToast(action) {
	if (action === 'restore') {
		toast.classList.remove('error');
		toast.classList.add('restore');
		toast.innerText = 'Haz reinciado el contador';
	} else if (action === 'error') {
		toast.classList.remove('restore');
		toast.classList.add('error');
		toast.innerText = 'No puedes generar números negativos';
	}

	toast.classList.add('visible');

	setTimeout(() => {
		toast.classList.remove('visible');
	}, 3000);
}
