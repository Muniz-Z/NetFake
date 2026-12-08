const allProfiles = [
    { name: 'Du', image: '../Imagens/Icone_Du.png' },
    { name: 'Pedro', image: '../Imagens/Icone_Pedro.png' },
    { name: 'Mara', image: '../Imagens/Icone_Mara.jpg' }
];

function renderActiveProfile() {
    const selectedProfile = JSON.parse(localStorage.getItem('selectedProfile'));

    const profileNameSpan = document.getElementById('profile-name');
    const profileIconImg = document.getElementById('profile-icon');

    if (selectedProfile) {
        profileNameSpan.textContent = selectedProfile.name;
        profileIconImg.src = selectedProfile.image;
    } else {
        profileNameSpan.textContent = 'Convidado';
        profileIconImg.src = '../Imagens/default-icon.png'; // imagem padrão se não houver seleção
    }
}

function renderOtherProfiles() {
    const selectedProfile = JSON.parse(localStorage.getItem('selectedProfile'));
    const menuList = document.querySelector('.profile-menu ul');

    // Remove perfis antigos (mantém apenas itens fixos)
    // Vamos considerar que os itens fixos têm uma classe específica
    const dynamicLis = menuList.querySelectorAll('li.dynamic-profile');
    dynamicLis.forEach(li => li.remove());

    // Cria novos <li> para perfis que não estão selecionados
    const otherProfiles = allProfiles.filter(p => !selectedProfile || p.name !== selectedProfile.name);

    otherProfiles.forEach(profile => {
        const li = document.createElement('li');
        li.classList.add('dynamic-profile'); // marca como perfil dinâmico

        const img = document.createElement('img');
        img.src = profile.image;
        img.alt = profile.name;

        const link = document.createElement('a');
        link.href = '#';
        link.textContent = profile.name;

        // Quando clicar, salva novo perfil e atualiza a interface
        link.addEventListener('click', () => {
            localStorage.setItem('selectedProfile', JSON.stringify(profile));
            renderActiveProfile();
            renderOtherProfiles();
        });

        li.appendChild(img);
        li.appendChild(link);

        // Insere antes dos itens fixos
        const firstFixedItem = menuList.querySelector('li:not(.dynamic-profile)');
        menuList.insertBefore(li, firstFixedItem);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    renderActiveProfile();
    renderOtherProfiles();
});
