// Menyu bölməsinə yumşaq sürüşmə
function scrollToMenu() {
    document.getElementById('menu').scrollIntoView({
        behavior: 'smooth'
    });
}

// Sayfa yükləndikdə
document.addEventListener('DOMContentLoaded', function() {
    console.log('Qəhvə Dükkanı saytına xoş gəldiniz!');
});
