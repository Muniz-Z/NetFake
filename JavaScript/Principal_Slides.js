// Dados de exemplo
const filmes = [
    // Seus dados de filmes aqui
    {
        imgSrc: '/Imagens/sandman.jpeg',
        videoSrc: 'trailer1.mp4',
        icon1: '/Imagens/play.png',
        icon2: '/Imagens/mais.png',
        icon3: '/Imagens/gostar.png',
        icon4: '/Imagens/seta-para-baixo.png',
        duration: '2 Temporadas',
        ageRating: '/Imagens/NR18 (AUTO).png',
        hd: true,
        genres: 'Violência Extrema, Conteúdo sexual, Drogas'
    },
    {
        imgSrc: '/Imagens/brick.jpg',
        videoSrc: 'trailer1.mp4',
        icon1: '/Imagens/play.png',
        icon2: '/Imagens/mais.png',
        icon3: '/Imagens/gostar.png',
        icon4: '/Imagens/seta-para-baixo.png',
        duration: '1h 40min',
        ageRating: '/Imagens/NR16 (AUTO).png',
        hd: true,
        genres: 'Sinistro, Mistério, Sobrevivência'
    },
    {
        imgSrc: '/Imagens/too much.jpg',
        videoSrc: 'trailer1.mp4',
        icon1: '/Imagens/play.png',
        icon2: '/Imagens/mais.png',
        icon3: '/Imagens/gostar.png',
        icon4: '/Imagens/seta-para-baixo.png',
        duration: '10 episódios',
        ageRating: '/Imagens/NR16 (AUTO).png',
        hd: true,
        genres: 'Picante, Inteligente, Comédia '
    },
    {
        imgSrc: '/Imagens/Angela.jpeg',
        videoSrc: 'trailer1.mp4',
        icon1: '/Imagens/play.png',
        icon2: '/Imagens/mais.png',
        icon3: '/Imagens/gostar.png',
        icon4: '/Imagens/seta-para-baixo.png',
        duration: 'minisérie',
        ageRating: '/Imagens/NR16 (AUTO).png',
        hd: true,
        genres: 'Psicológico, Suspense no Ar, Jogo Mental'
    },
    {
        imgSrc: '/Imagens/Unhas.jpg',
        videoSrc: 'trailer1.mp4',
        icon1: '/Imagens/play.png',
        icon2: '/Imagens/mais.png',
        icon3: '/Imagens/gostar.png',
        icon4: '/Imagens/seta-para-baixo.png',
        duration: '1h 36min',
        ageRating: '/Imagens/NR16 (AUTO).png',
        hd: true,
        genres: 'Distópico, Sangrento, Artes Marciais'
    },
    {
        imgSrc: '/Imagens/Ursos.jpg',
        videoSrc: 'trailer1.mp4',
        icon1: '/Imagens/play.png',
        icon2: '/Imagens/mais.png',
        icon3: '/Imagens/gostar.png',
        icon4: '/Imagens/seta-para-baixo.png',
        duration: 'minisérie',
        ageRating: '/Imagens/NR10 (AUTO).png',
        hd: true,
        genres: 'Mágico, Irrelevante, Infantil'
    },
   
];

// Dados para a nova seção
const topTenFilmes = [
    {
        imagem: '/Imagens/guard2.jpeg',
        video: 'trailer1.mp4',
        icone1: '/Imagens/play.png',
        icone2: '/Imagens/mais.png',
        icone3: '/Imagens/gostar.png',
        icone4: '/Imagens/seta-para-baixo.png',
        duration: '1h 46min',
        idade: '/Imagens/NR16 (AUTO).png',
        HD: true,
        genero: 'Impactante Suspense no Ar Suspense de Ação'
    },
    {
        imagem: '/Imagens/rapida-e-mortal.jpeg',
        video: 'trailer1.mp4',
        icone1: '/Imagens/play.png',
        icone2: '/Imagens/mais.png',
        icone3: '/Imagens/gostar.png',
        icone4: '/Imagens/seta-para-baixo.png',
        duration: '1h 48min',
        idade: '/Imagens/NR14 (AUTO).png',
        HD: true,
        genero: 'Suspense no Ar Empolgantes Faroeste'
    },
    {
        imagem: '/Imagens/kpop.jpg',
        video: 'trailer1.mp4',
        icone1: '/Imagens/play.png',
        icone2: '/Imagens/mais.png',
        icone3: '/Imagens/gostar.png',
        icone4: '/Imagens/seta-para-baixo.png',
        duration: '1h 39min',
        idade: '/Imagens/NR10 (AUTO).png',
        HD: true,
        genero: 'Mágico Imaginativo Comédia de Ação'
    },
    {
        imagem: '/Imagens/Unhas.jpg',
        video: 'trailer1.mp4',
        icone1: '/Imagens/play.png',
        icone2: '/Imagens/mais.png',
        icone3: '/Imagens/gostar.png',
        icone4: '/Imagens/seta-para-baixo.png',
        duration: '1h 36min',
        idade: '/Imagens/NR16 (AUTO).png',
        HD: true,
        genero: 'Distópico Sangrento Artes Marciais'
    },
    {
        imagem: '/Imagens/infinite.jpeg',
        video: 'trailer1.mp4',
        icone1: '/Imagens/play.png',
        icone2: '/Imagens/mais.png',
        icone3: '/Imagens/gostar.png',
        icone4: '/Imagens/seta-para-baixo.png',
        duration: '1h 47min',
        idade: '/Imagens/NR14 (AUTO).png',
        HD: true,
        genero: 'Ação Ficção Científica Aventura'
    },
    {
        imagem: '/Imagens/Smile-2.jpg',
        video: 'trailer1.mp4',
        icone1: '/Imagens/play.png',
        icone2: '/Imagens/mais.png',
        icone3: '/Imagens/gostar.png',
        icone4: '/Imagens/seta-para-baixo.png',
        duration: '2h 7min',
        idade: '/Imagens/NR18 (AUTO).png',
        HD: true,
        genero: 'Sangrento Psicológico Terror'
    },
    {
        imagem: '/Imagens/Madea.jpg',
        video: 'trailer1.mp4',
        icone1: '/Imagens/play.png',
        icone2: '/Imagens/mais.png',
        icone3: '/Imagens/gostar.png',
        icone4: '/Imagens/seta-para-baixo.png',
        duration: '1h 44min',
        idade: '/Imagens/NR12 (AUTO).png',
        HD: true,
        genero: 'Irreverente Agradável Comédia'
    },
    {
        imagem: '/Imagens/brick.jpg',
        video: 'trailer1.mp4',
        icone1: '/Imagens/play.png',
        icone2: '/Imagens/mais.png',
        icone3: '/Imagens/gostar.png',
        icone4: '/Imagens/seta-para-baixo.png',
        duration: '1h 40min',
        idade: '/Imagens/NR16 (AUTO).png',
        HD: true,
        genero: 'Sinistro Mistério Sobrevivência'
    },
    {
        imagem: '/Imagens/Match-Divino.jpg',
        video: 'trailer1.mp4',
        icone1: '/Imagens/play.png',
        icone2: '/Imagens/mais.png',
        icone3: '/Imagens/gostar.png',
        icone4: '/Imagens/seta-para-baixo.png',
        duration: '1h 39min',
        idade: '/Imagens/L (AUTO).png',     
        HD: true,
        genero: 'Encantador Inspirador Fé e Espiritualidade'
    },
    {
        imagem: '/Imagens/Exorcista.jpg',
        video: 'trailer1.mp4',
        icone1: '/Imagens/play.png',
        icone2: '/Imagens/mais.png',
        icone3: '/Imagens/gostar.png',
        icone4: '/Imagens/seta-para-baixo.png',
        duration: '1h 51min',
        idade: '/Imagens/NR16 (AUTO).png',
        HD: true,
        genero: 'Sinistro Assustador Terror Sobrenatural'
    },
    // Seus dados de top ten filmes aqui
];

function criarCardFilme(filme) {
    const cardContainer = document.createElement('div');
    cardContainer.className = 'card-container';

    // Container da imagem e vídeo
    const cardImage = document.createElement('div');
    cardImage.className = 'card-image';

    // Poster
    const poster = document.createElement('img');
    poster.src = filme.imgSrc;
    poster.alt = 'Poster';
    poster.className = 'poster-img';

    // Trailer
    const trailer = document.createElement('video');
    trailer.src = filme.videoSrc;
    trailer.className = 'trailer-video';
    trailer.autoplay = true;
    trailer.loop = true;
    trailer.muted = true;

    cardImage.appendChild(poster);
    cardImage.appendChild(trailer);

    // Informações do card
    const cardInfo = document.createElement('div');
    cardInfo.className = 'card-info';
    cardInfo.innerHTML = `
        <div class="icons">
            <img src="${filme.icon1}" alt="Ícone play" class="play-icon">
            <img src="${filme.icon2}" alt="Ícone mais">
            <img src="${filme.icon3}" alt="Ícone gostei">
            <img src="${filme.icon4}" alt="Ícone seta" style="margin-left: auto;">
        </div>
        <div class="details">
            <img src="${filme.ageRating}" alt="Faixa Etária">
            <h5>${filme.duration}</h5>
              <h5 class="${filme.hd ? 'hd-tag' : ''}">${filme.hd ? 'HD' : ''}</h5>
        </div>
        <h4 class="genres">${filme.genres.split(',').map(genre => genre.trim()).join(' <span class="dot">•</span> ')}</h4>
    `;

    cardContainer.appendChild(cardImage);
    cardContainer.appendChild(cardInfo);

    return cardContainer;
}
let floatTimeout;

document.addEventListener('mouseover', (event) => {
    const originalCard = event.target.closest('.card-container');
    if (!originalCard || originalCard.classList.contains('card-float')) return;

    clearTimeout(floatTimeout); // cancela remoção pendente

    removeCardFloat(); // Remove anteriores

    const clone = originalCard.cloneNode(true);
    clone.classList.add('card-float');

    const rect = originalCard.getBoundingClientRect();
    clone.style.top = `${window.scrollY + rect.top}px`;
    clone.style.left = `${rect.left}px`;

    document.body.appendChild(clone);
});

document.addEventListener('mouseout', (event) => {
    const from = event.target;
    const to = event.relatedTarget;

    // Aguarda um pequeno tempo para verificar se o mouse realmente saiu
    floatTimeout = setTimeout(() => {
        if (
            (!to || (!to.closest('.card-container') && !to.closest('.card-float')))
        ) {
            removeCardFloat();
        }
    }, 2000); // tempo pequeno, só pra garantir o movimento do mouse
});

function removeCardFloat() {
    const float = document.querySelector('.card-float');
    if (float) float.remove();
}
// Função para criar os cards top ten dinamicamente com numeração ao lado
function gerarCardsTopTen(topTenFilmes, index) {
    const cardConteiner = document.createElement('div');
    cardConteiner.className = 'card-conteiner';

    const card = document.createElement('div');
    card.className = 'cards-conteiner';

    const cardImagem = document.createElement('div');
    cardImagem.className = 'cards-imagem';
    const imagemElement = document.createElement(topTenFilmes.video ? 'video' : 'img');
    imagemElement.src = topTenFilmes.video || topTenFilmes.imagem;
    if (topTenFilmes.video) {
        imagemElement.autoplay = true;
        imagemElement.loop = true;
        imagemElement.muted = true;
    }
    cardImagem.appendChild(imagemElement);

    const cardInformation = document.createElement('div');
    cardInformation.className = 'cards-information';
    cardInformation.innerHTML = `
        <div class="icones">
            <img src="${topTenFilmes.icone1}" alt="Ícone 1">
            <img src="${topTenFilmes.icone2}" alt="Ícone 2">
            <img src="${topTenFilmes.icone3}" alt="Ícone 3">
            <img src="${topTenFilmes.icone4}" alt="Ícone 4" style="margin-left: auto;">
        </div>
        <div class="detalhes">
        <img src="${topTenFilmes.idade}" alt="Faixa Etária">
            <h5>${topTenFilmes.duration} </h5>
            <h5>${topTenFilmes.HD ? 'HD' : ''}</h5>
        </div>
        <h4 class="generos">${topTenFilmes.genero}</h4>
    `;

    card.appendChild(cardImagem);
    card.appendChild(cardInformation);

  const wrapper = document.createElement('div');
wrapper.className = 'card-wrapper'; // Novo contêiner

const ranking = document.createElement('div');
ranking.className = 'card-ranking';
ranking.textContent = index + 1;

wrapper.appendChild(ranking);
wrapper.appendChild(card); // card já tem imagem e info

return wrapper;
}

// Função para adicionar os cards ao container
function adicionarCards() {
    const container = document.getElementById('slideShowContainer');
    filmes.forEach(filme => {
        const card = criarCardFilme(filme);
        container.appendChild(card);
    });

    ajustarBotoesSlide(container, '.slide-arrow.left', '.slide-arrow.right');
}

// Função para adicionar os cards ao container
function AumentarCards() {
    const conteiner = document.getElementById('SlideTop');
    topTenFilmes.forEach((topTenFilme, index) => {
        const cards = gerarCardsTopTen(topTenFilme, index);
        conteiner.appendChild(cards);
    });

    ajustarBotoesSlide(conteiner, '.Slide-Seta.Esquerda', '.Slide-Seta.Direita');
}

function ajustarBotoesSlide(container, leftArrowSelector, rightArrowSelector) {
    const slideArrowLeft = document.querySelector(leftArrowSelector);
    const slideArrowRight = document.querySelector(rightArrowSelector);

    const cardWidth = 250; // Largura do card
    const cardGap = 20; // Espaçamento entre os cards

    const totalCards = container.children.length;
    const containerWidth = container.offsetWidth;
    const totalWidth = totalCards * (cardWidth + cardGap) - cardGap; // Largura total considerando espaçamento

    // Exibe ou oculta a seta direita
    if (totalWidth > containerWidth) {
        slideArrowRight.classList.remove('hidden');
    } else {
        slideArrowRight.classList.add('hidden');
    }

    // Exibe ou oculta a seta esquerda com base na posição de rolagem
    if (container.scrollLeft > 0) {
        slideArrowLeft.classList.remove('hidden');
    } else {
        slideArrowLeft.classList.add('hidden');
    }

    // Exibe ou oculta a seta direita com base na rolagem
    if (container.scrollLeft + container.offsetWidth < totalWidth) {
        slideArrowRight.classList.remove('hidden');
    } else {
        slideArrowRight.classList.add('hidden');
    }
}

// Função para rolar para a esquerda
function scrollCardsLeft() {
    const container = document.getElementById('slideShowContainer');
    const cardWidth = 250; // Largura do card
    const cardGap = 20; // Espaçamento entre os cards
    const scrollAmount = cardWidth + cardGap;

    // Verifica o quanto pode rolar para a esquerda
   
    container.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
}

// Função para rolar para a direita
function scrollCardsRight() {
    const container = document.getElementById('slideShowContainer');
    const cardWidth = 250; // Largura do card
    const cardGap = 20; // Espaçamento entre os cards
    const scrollAmount = cardWidth + cardGap;

    // Verifica o quanto pode rolar para a direita
   container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
}

// Função para rolar para a esquerda na nova seção
function scrollCardsEsquerda() {
    const conteiner = document.getElementById('SlideTop');
    const cardsWidth = 250; // Largura do card
    const cardsGap = 20; // Espaçamento entre os cards
    const scrollAmount = cardsWidth + cardsGap;

    // Verifica o quanto pode rolar para a esquerda
    const maxScrollLeft = Math.max(conteiner.scrollLeft - scrollAmount, 0);
    conteiner.scrollTo({ left: maxScrollLeft, behavior: 'smooth' });
    console.log('Rolagem esquerda:', conteiner.scrollLeft);
}

// Função para rolar para a direita na nova seção
function scrollCardsDireita() {
    const conteiner = document.getElementById('SlideTop');
    const cardsWidth = 250; // Largura do card
    const cardsGap = 20; // Espaçamento entre os cards
    const scrollAmount = cardsWidth + cardsGap;

    // Verifica o quanto pode rolar para a direita
    const maxScrollLeft = Math.min(conteiner.scrollLeft + scrollAmount, conteiner.scrollWidth - conteiner.offsetWidth);
    conteiner.scrollTo({ left: maxScrollLeft, behavior: 'smooth' });
    console.log('Rolagem direita:', conteiner.scrollLeft);
}

// Atualiza as setas ao carregar a página e quando a rolagem for ajustada
window.onload = () => {
    adicionarCards();
    AumentarCards(); // Inicializa os cards top ten

    const slideShowContainer = document.getElementById('slideShowContainer');
    slideShowContainer.addEventListener('scroll', () => ajustarBotoesSlide(slideShowContainer, '.slide-arrow.left', '.slide-arrow.right'));

    const slideTopContainer = document.getElementById('SlideTop');
    slideTopContainer.addEventListener('scroll', () => ajustarBotoesSlide(slideTopContainer, '.Slide-Seta.Esquerda', '.Slide-Seta.Direita'));
};

window.addEventListener('DOMContentLoaded', () => {
    document.querySelector('.slide-arrow.left')?.addEventListener('click', scrollCardsLeft);
    document.querySelector('.slide-arrow.right')?.addEventListener('click', scrollCardsRight);

    document.querySelector('.Slide-Seta.Esquerda')?.addEventListener('click', scrollCardsEsquerda);
    document.querySelector('.Slide-Seta.Direita')?.addEventListener('click', scrollCardsDireita);
});