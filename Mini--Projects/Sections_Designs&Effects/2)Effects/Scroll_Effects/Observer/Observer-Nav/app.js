const sections = document.querySelectorAll('section');
const trans = document.querySelector('.trans');
const gradients = ['coral', 'chartreuse', 'chocolate', 'cadetblue'];

const options = {
    threshold: 0.8,
}


let observer = new IntersectionObserver(navScroll, options)

function navScroll(entries) {
    entries.forEach(entry => {
        let className = entry.target.className;
        let activeLink = document.querySelector(`[data-page = ${className}]`);
        let elementIndex = entry.target.getAttribute('data-index');
        let coordinates = activeLink.getBoundingClientRect();



        let directions = {
            height: coordinates.height,
            width: coordinates.width,
            top: coordinates.top,
            left: coordinates.left
        }


        if (entry.isIntersecting) {
            trans.style.setProperty('height', `${directions.height}px`)
            trans.style.setProperty('width', `${directions.width}px`)
            trans.style.setProperty('top', `${directions.top}px`)
            trans.style.setProperty('left', `${directions.left}px`)

            trans.style.backgroundColor = gradients[elementIndex]
        }
    });
}

sections.forEach(section => {
    observer.observe(section)
});