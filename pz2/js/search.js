// Пошук країни за назвою, яку передано в адресі сторінки
var countries = {
    'франція': 'france',
    'німеччина': 'germany',
    'італія': 'italy',
    'іспанія': 'spain'
};
var match = location.search.match(/q=([^&]*)/);

if (match && match[1] !== '') {
    var text = decodeURIComponent(match[1].replace(/\+/g, ' '));
    var name = text.replace(/^\s+|\s+$/g, '').toLowerCase();

    if (countries[name]) {
        location.href = 'country/' + countries[name] + '.html';
    } else {
        var message = document.getElementById('message');
        message.appendChild(document.createTextNode('Країну «' + text + '» не знайдено. Оберіть країну зі списку.'));
        document.getElementById('q').value = text;
    }
}
