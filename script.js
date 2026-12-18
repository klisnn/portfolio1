
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', () => {
        console.log('Навигация жұмыс істейді!');
    });
});

document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', () => {
        console.log('Батырма басылды!');
    });
});

console.log('IT Portfolio іске қосылды!');
