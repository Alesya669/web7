// script.js
$(document).ready(function(){
    $('.gallery').slick({
        slidesToShow: 3,
        slidesToScroll: 1,
        arrows: true,
        dots: false,
        infinite: true,
        speed: 300,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1
                }
            },
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1
                }
            }
        ]
    });

    // Создание точек пейджера
    function createPagerDots() {
        var slideCount = $('.gallery').slick('getSlick').slideCount;
        var slidesToShow = $('.gallery').slick('getSlick').options.slidesToShow;
        var totalPages = Math.ceil(slideCount / slidesToShow);

        var dotsHtml = '';
        for (var i = 0; i < totalPages; i++) {
            dotsHtml += '<div class="dot" data-page="' + i + '"></div>';
        }
        $('#pagerDots').html(dotsHtml);

        // Обработчик клика на точки
        $('.dot').on('click', function() {
            var page = $(this).data('page');
            var slidesToShow = $('.gallery').slick('getSlick').options.slidesToShow;
            var targetSlide = page * slidesToShow;
            $('.gallery').slick('slickGoTo', targetSlide);
        });

        updateActiveDot();
    }

    // Обновление активной точки
    function updateActiveDot() {
        var currentSlide = $('.gallery').slick('slickCurrentSlide');
        var slidesToShow = $('.gallery').slick('getSlick').options.slidesToShow;
        var currentPage = Math.floor(currentSlide / slidesToShow);

        $('.dot').removeClass('active');
        $('.dot[data-page="' + currentPage + '"]').addClass('active');
    }

    // Инициализация точек пейджера
    createPagerDots();

    // Обновление точек при изменении слайда
    $('.gallery').on('afterChange', function(event, slick, currentSlide){
        updateActiveDot();
    });

    // Обновление точек при изменении размера окна
    $(window).on('resize', function(){
        setTimeout(function() {
            createPagerDots();
            updateActiveDot();
        }, 100);
    });
});