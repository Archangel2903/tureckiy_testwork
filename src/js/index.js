import '../scss/main.scss';
import $ from 'jquery';
import 'bootstrap';
import 'popper.js';

$(window).on('load', function () {
    let b = $('body');

    if (/Android|webOS|iPhone|iPad|iPod|BlackBerry/i.test(navigator.userAgent)) {
        b.addClass('ios');
    } else {
        b.addClass('web');
    }
});

$(function () {
    const burger = document.querySelector('.header-mobile__burger');
    const menu = document.querySelector('.header-mobile__content');

    burger.addEventListener('click', () => {
        document.body.classList.toggle('overflow-hidden');
        burger.classList.toggle('active');
        menu.classList.toggle('active');
    });
});