document.querySelectorAll('.Diferentes-wrapper').forEach(wrapper => {
    const img = wrapper.querySelector('img');
    const name = wrapper.querySelector('p').textContent;

    wrapper.addEventListener('click', function() {
        localStorage.setItem('selectedProfile', JSON.stringify({
            name: name,
            image: img.src
        }));

        window.location.href = 'Principal.html';
    });
});