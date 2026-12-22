// Сервера в навчальному проєкті немає, тому після перевірки полів показуємо повідомлення
document.getElementById('feedback').onsubmit = function () {
    document.getElementById('message').innerHTML = 'Поля заповнено правильно. Сайт навчальний, тому повідомлення не надсилається.';
    return false;
};
