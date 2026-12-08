document.querySelectorAll('nav a').forEach(function(link) {
    link.addEventListener('click', function(event) {
        event.preventDefault(); // Previne o comportamento padrão do link
        
        // Remove a classe 'active' de todos os links
        document.querySelectorAll('nav a').forEach(function(item) {
            item.classList.remove('active');
        });
        
        // Adiciona a classe 'active' ao item clicado
        this.classList.add('active');
    });
});
const searchIcon = document.querySelector('.search-icon');
const searchInput = document.querySelector('.search-input');

searchIcon.addEventListener('click', function(event) {
    event.preventDefault();

    // Alternar a classe 'active' para o ícone
    searchIcon.classList.toggle('active');
    
    // Alternar a classe 'show' para o input de busca
    searchInput.classList.toggle('show');
    
    // Focar no input quando ele aparecer
    if (searchInput.classList.contains('show')) {
        searchInput.focus();
    }
});

// Função para fechar o input ao clicar fora
document.addEventListener('click', function(event) {
    const isClickInside = searchIcon.contains(event.target) || searchInput.contains(event.target);

    if (!isClickInside) {
        searchIcon.classList.remove('active');
        searchInput.classList.remove('show');
    }
});
document.addEventListener('DOMContentLoaded', function() {
    const notifications = [
        { image: '/Imagens/brick.jpg', title: 'Já Disponível : BRICKS', time: 'Há 10 minutos' },
        { image: '/Imagens/Angela.jpeg', title: 'Já Disponível 1ª Temporada', time: 'Há 2 horas' },
        { image: '/Imagens/Unhas.jpg', title: 'Já Disponível : COM UNHAS E DENTES', time: 'Há 4 horas' }
    ];

    const notificationPopup = document.querySelector('.notification-popup');

    // Função para criar uma notificação
    function createNotification(notification) {
        const notificationElement = document.createElement('div');
        notificationElement.classList.add('notification');

        const img = document.createElement('img');
        img.src = notification.image;
        img.alt = notification.title;
        img.classList.add('notification-img');

        const textDiv = document.createElement('div');
        textDiv.classList.add('notification-text');

        const title = document.createElement('h5');
        title.textContent = `Novidade: ${notification.title}`;

        const time = document.createElement('p');
        time.textContent = notification.time;

        textDiv.appendChild(title);
        textDiv.appendChild(time);

        notificationElement.appendChild(img);
        notificationElement.appendChild(textDiv);

        return notificationElement;
    }

    // Adicionar todas as notificações ao contêiner
    notifications.forEach(notification => {
        const notificationElement = createNotification(notification);
        notificationPopup.appendChild(notificationElement);
    });
});
 // Recupera a imagem do perfil do localStorage
 const selectedProfile = localStorage.getItem('selectedProfile');
 if (selectedProfile) {
     document.getElementById('profile-icon').src = selectedProfile;
 }
 document.addEventListener('click', function(event) {
    const profileMenu = document.querySelector('.profile-menu');
    const profileIconLink = document.querySelector('.profile-icon-link');

    if (!profileMenu.contains(event.target) && !profileIconLink.contains(event.target)) {
        profileMenu.style.display = 'none';
    }
});
// Seleciona os elementos do vídeo e do botão de volume/replay
const video = document.getElementById('video');
const volumeReplayBtn = document.getElementById('volume-replay-btn');
const volumeReplayImg = document.getElementById('volume-replay-img');

// Função para alternar entre mute/unmute e mudar a imagem do botão
function toggleMute() {
    if (video.muted) {
        video.muted = false;
        volumeReplayImg.src = '../Imagens/volume.png'; // Ícone de som ativado
    } else {
        video.muted = true;
        volumeReplayImg.src = '../Imagens/mute.png'; // Ícone de som desativado
    }
}

// Função para resetar o vídeo e mudar a imagem para replay
function replayVideo() {
    video.currentTime = 0;
    video.play();
    volumeReplayImg.src = '../Imagens/replay.png'; // Ícone de mute após replay
}

// Adiciona eventos de clique ao botão para alternar entre mute/unmute
volumeReplayBtn.addEventListener('click', function() {
    if (video.paused || video.ended) {
        replayVideo();
    } else {
        toggleMute();
    }
});

// Adiciona um evento para quando o vídeo terminar
video.addEventListener('ended', function() {
    volumeReplayImg.src = '../Imagens/replay.png'; // Ícone de replay
    volumeReplayBtn.classList.add('rotate'); // Gira o ícone para baixo
});
const profileMenu = document.querySelector('.profile-menu');
const profileIconLink = document.querySelector('.profile-icon-link');
const profileContainer = document.querySelector('.profile-container');

let isClicked = false;

// Abre/fecha ao clicar
profileIconLink.addEventListener('click', function (event) {
    event.preventDefault();
    event.stopPropagation();
    
    isClicked = !isClicked;
    profileMenu.style.display = isClicked ? 'block' : 'none';
});

// Exibe ao passar o mouse (hover)
profileContainer.addEventListener('mouseenter', function () {
    if (!isClicked) {
        profileMenu.style.display = 'block';
    }
});

// Oculta ao sair com o mouse (se não tiver clicado)
profileContainer.addEventListener('mouseleave', function () {
    if (!isClicked) {
        profileMenu.style.display = 'none';
    }
});

// Fecha se clicar fora de toda a área
document.addEventListener('click', function (event) {
    const isClickInside = profileContainer.contains(event.target);

    if (!isClickInside) {
        profileMenu.style.display = 'none';
        isClicked = false;
    }
});
// Muda o fundo do header ao fazer scroll
window.addEventListener('scroll', function () {
    const header = document.querySelector('header');

    if (window.scrollY > 10) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});