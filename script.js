const images = document.querySelectorAll('img');
const selectedList = document.getElementById('selected-items');

images.forEach(img => {
    img.addEventListener('click', () => {
        const name = img.dataset.name;
        if (!document.querySelector(`li[data-name="${name}"]`)) {
            const li = document.createElement('li');
            li.textContent = name;
            li.dataset.name = name;
            li.addEventListener('click', () => li.remove());
            selectedList.appendChild(li);
        }
    });
});