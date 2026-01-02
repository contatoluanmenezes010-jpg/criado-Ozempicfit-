// Menu hambúrguer para mobile
document.addEventListener('DOMContentLoaded', function() {
    const menu = document.querySelector('.menu');
    const btnMenu = document.createElement('button');
    btnMenu.innerHTML = '☰';
    btnMenu.classList.add('btn-menu');
    document.querySelector('.cabecalho .container').appendChild(btnMenu);

    btnMenu.addEventListener('click', function() {
        menu.classList.toggle('active');
        if (menu.classList.contains('active')) {
            menu.style.display = 'flex';
            menu.style.flexDirection = 'column';
            menu.style.position = 'absolute';
            menu.style.top = '70px';
            menu.style.right = '20px';
            menu.style.background = 'white';
            menu.style.padding = '20px';
            menu.style.borderRadius = '5px';
            menu.style.boxShadow = '0 2px 5px rgba(0,0,0,0.1)';
        } else {
            menu.style.display = 'none';
        }
    });

    // Rolagem suave para links internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});
