
const toggle = document.getElementById('toggle')
const nav = document.getElementById('nav')
const left = document.querySelector('.left')
const right = document.querySelector('.right')
const container = document.querySelector('.container')

toggle.addEventListener('click', () => nav.classList.toggle('nav-links'))
left.addEventListener('mouseenter', () => container.classList.add('hover-left'))
left.addEventListener('mouseleave', () => container.classList.remove('hover-left'))

right.addEventListener('mouseenter', () => container.classList.add('hover-right'))
right.addEventListener('mouseleave', () => container.classList.remove('hover-right'))
