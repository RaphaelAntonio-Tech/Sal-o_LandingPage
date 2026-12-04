

function menuOpen() {
    const navResponsive = document.querySelector('.nav-responsive')
    navResponsive.style.right = '5px'
}

function closeMenu() {
    const navResponsive = document.querySelector('.nav-responsive')
    navResponsive.style.right = '-300px'
}

// HEADER
ScrollReveal().reveal('.header, .title-footer', {
   origin: 'left',
   duration: 1000,
   distance: '20%'   
})
ScrollReveal().reveal('.logotipo', {
    delay: 200,
    interval: 16,
    reset: true,
})
ScrollReveal().reveal('.nav-link, .button-footer', {
    duration: 800,
    origin:'top',
    interval: 200,
    reset: true,
})
ScrollReveal().reveal('.button-ranger', {
    delay: 200,
    interval: 16,
    reset: true, 
})


// Presentation
ScrollReveal().reveal('.title, .subtitle-presentation, .title-about', {
   origin: 'left',
   duration: 1000,
   distance: '20%'   
})
ScrollReveal().reveal('.scheduling, .services, .card-differentiators, .hr, .socialmedia-scroll, .space, .title-value, .hr-value, .value', {
    duration: 800,
    origin:'top',
    interval: 200,
    reset: true,
})

// About salon
ScrollReveal().reveal('.img-left1, .img-left2, .contact-content, .socialmediaFooter ', {
    duration: 800,
    origin:'bottom',
    distance:'10%',
    interval: 200,
    reset: true,
})
ScrollReveal().reveal('.img-right1, .img-right2, .about-content, .card-professionals ', {
    duration: 800,
    origin:'top',
    distance:'10%',
    interval: 200,
    reset: true,
})

// serviços container
ScrollReveal().reveal('.title-services, .title-professionals, .icon-location, .location-iframe, .socialmedia-card',{
    duration: 800,
    origin: 'left',
    distance: '10%',
    interval: 200,
    reset: true,
})
ScrollReveal().reveal('.card-service, .location-content, .paragraph-iconlocation, .card-form', {
    duration: 800,
    origin: 'right',
    distance: '10%',
    interval: 200,
    reset: true,
})
