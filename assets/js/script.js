

function menuOpen() {
    const navResponsive = document.querySelector('.nav-responsive')
    const background = document.querySelector('.background')

    background.style.display = 'flex'
    navResponsive.style.right = '5px'
}

function closeMenu() {
    const navResponsive = document.querySelector('.nav-responsive')
    const background = document.querySelector('.background')
    
    background.style.display = 'none'
    navResponsive.style.right = '-300px'
}

// HEADER
ScrollReveal().reveal('.header, .logotipo-footer, .title-last', {
   origin: 'left',
   duration: 1000,
   distance: '20%'   
})
ScrollReveal().reveal('.nav-link, .links-footer, .button-last, .card-form, .card-forms, .title-location, .paragraph-about', {
    duration: 800,
    origin:'top',
    interval: 200,
    reset: true,
})


// Presentation
ScrollReveal().reveal('.title, .subtitle-presentation, .title-about, .title-presentation', {
   origin: 'left',
   duration: 1000,
   distance: '20%'   
})
ScrollReveal().reveal('.scheduling, .services, .card-differentiators, .hr, .socialmedia-scroll, .title-value, .hr-value, .value, ', {
    duration: 800,
    origin:'top',
    interval: 200,
    reset: true,
})

// About salon
ScrollReveal().reveal('.img-left1, .img-left2, .contact-content, ..form-container, .title-form , .nav-responsive ', {
    duration: 800,
    origin:'bottom',
    distance:'10%',
    interval: 200,
    reset: true,
})
ScrollReveal().reveal('.img-right1, .img-right2, .about-content, .card-professionals', {
    duration: 800,
    origin:'top',
    distance:'10%',
    interval: 200,
    reset: true,
})

// serviços container
ScrollReveal().reveal('.title-services, .title-professionals, .icon-location, .location-iframe, .socialmedia-card, .mensage-socialMedia, .title-contact, .times-card',{
    duration: 800,
    origin: 'left',
    distance: '10%',
    interval: 200,
    reset: true,
})
ScrollReveal().reveal('.card-service, .location-content, .paragraph-iconlocation, .card-form, .image-presentation', {
    duration: 800,
    origin: 'right',
    distance: '10%',
    interval: 200,
    reset: true,
})
