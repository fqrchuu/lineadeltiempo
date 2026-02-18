const wrappers = document.querySelectorAll('.timeline-wrapper');

wrappers.forEach(wrapper => {

    const timeline = wrapper.querySelector('.timeline');
    const btnLeft = wrapper.querySelector('.left');
    const btnRight = wrapper.querySelector('.right');
    const cards = wrapper.querySelectorAll('.card');

    btnRight.addEventListener('click', () => {
        timeline.scrollBy({ left: 280, behavior: 'smooth' });
    });

    btnLeft.addEventListener('click', () => {
        timeline.scrollBy({ left: -280, behavior: 'smooth' });
    });

    cards.forEach(card => {
        card.addEventListener('click', () => {

            const content = card.querySelector('.info-content').innerHTML;

            document.getElementById('infoBox').innerHTML = content;

        });
    });

});
