document.addEventListener('DOMContentLoaded', function () {
    const form = document.forms['orderForm'];
    if (!form) return;

    form.addEventListener('submit', function (event) {
    event.preventDefault();

    const formData = new FormData(form);

    console.log('Данные формы:');
    for (const [key, value] of formData.entries()) {
        console.log(key + ':', value);
    }
    const name = formData.get('name').trim();
    const phone = formData.get('phone').trim();
    const quantity = Number(formData.get('quantity'));

    if (name.length < 2) {
        Swal.fire({
        icon: 'error',
        title: 'Ошибка',
        text: 'Имя должно быть не короче 2 символов'
        });
        return;
    }
    if (quantity <= 0) {
        Swal.fire({
        icon: 'error',
        title: 'Ошибка',
        text: 'Количество должно быть больше нуля'
        });
        return;
    }
    Swal.fire({
        icon: 'success',
        title: 'Заказ оформлен!',
        text: `Спасибо, ${name}! Мы позвоним на номер ${phone}.`
    });
    form.reset();
    });
});