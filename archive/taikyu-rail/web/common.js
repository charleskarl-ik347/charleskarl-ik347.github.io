$(function(){
    var element = $('#pageTop');
    var position = 400; 
    element.hide();
    $(window).scroll(function(){
        if ($(this).scrollTop() > position) {
            $(element).fadeIn();
        } else {
            $(element).fadeOut();
        }
    });
});

$(function(){
    $('a[href^=#]').click(function() {
        var duration = 400;
        var href= $(this).attr("href");
        var target = $(href == "#" || href == "" ? 'html' : href);
        var position = target.offset().top;
        $('body,html').animate({scrollTop:position}, duration, 'swing');
        return false;
    });
});
$.fn.slideshow = function(options) {
    var o = $.extend({
        autoSlide    : true,
        effect       : 'fade',
        type         : 'repaet',
        interval     : 3000,
        duration     : 1000,
        imgHoverStop : true,
        navHoverStop : true
    }, options);

    var $slider      = $(this),
         $container  = $slider.find('.slideInner'),
         $element    = $container.children(),
         $prevNav    = $slider.find('.slidePrev'),
         $nextNav    = $slider.find('.slideNext'),
         $controlNav = $slider.find('.controlNav');

    var current = 0;
    var next = 1;
    var flag = 'nextElement';
    var stopFlag = false;
    $element.hide();
    $($element[0]).show();
    $(window).on('load resize', function(){
        elementHeight();
    });
    var elementHeight = function(){
        $container.height($element.height());
    };
    var start;
    var startTimer = function () {
        start = setInterval(function(){change();}, o.interval);
    };
    var stopTimer = function () {
         clearInterval(start);
    };

    var clear = function () {
        if($element.is(':animated')) { return false; }
   };

    if (o.type == 'stop') {
        $prevNav.hide();
    }

    var change = function(){

        clear();

        if (o.type == 'stop') {
            if(next > 0){
                $prevNav.fadeIn('slow');
            }else{
                $prevNav.fadeOut('slow');
            }
        }

        $controlNav.children('span').removeClass('current');
        $controlNav.children('span:eq(' + next + ')').addClass('current');

        if (o.effect == 'fade') {
            $($element[current]).not(':animated').fadeOut(o.duration);
            $($element[next]).not(':animated').fadeIn(o.duration);

        } else if  (o.effect == 'slide') {
            var elementWidth = $container.width();
            $element.css('display', 'block');
            $element.css('width', elementWidth +'px');
            if(flag == 'prevElement') {
                $element.css('left', - elementWidth +'px');
                $($element[current]).css('left', 0 +'px');
                $($element[current]).not(':animated').animate({'left': '+=' + elementWidth +'px'}, o.duration);
                $($element[next]).not(':animated').animate({'left': '+=' + elementWidth +'px'}, o.duration);
            }
            if(flag == 'nextElement') {
                $element.css('left', elementWidth +'px');
                $($element[current]).css('left', 0 +'px');
                $($element[current]).not(':animated').animate({'left': '-=' + elementWidth +'px'}, o.duration);
                $($element[next]).not(':animated').animate({'left': '-=' + elementWidth +'px'}, o.duration);
            }
        }

        if (o.type == 'repeat') {
            if ((next + 1) < $element.length) {
                 current = next;
                 next++;
            } else {
                 current = $element.length - 1;
                 next = 0;
            }
        }

        if (o.type == 'stop') {
            if ((next + 1) < $element.length) {
                current = next;
                next++;
                $nextNav.fadeIn();
            } else {
                current = $element.length - 1;
                next = 0;
                stopTimer();
                $nextNav.fadeOut();
                stopFlag = true;
          }
        }

    };

    var prevSlide = function () {
        clear();
        flag = 'prevElement';
        if(current == 0) {
            next = $element.length - 1;
        }else {
            next = current -1;
        }
        stopTimer();
        change();
        startTimer();
        flag = 'nextElement';
    }

    var nextSlide = function () {
        clear();
        flag = 'nextElement';
        stopTimer();
        change();
        startTimer();
    }

    $prevNav.click(function(){
        prevSlide();
        stopTimer();
    });

    $nextNav.click(function(){
        nextSlide();
        stopTimer();
    });

    $element.each(function (i) {
        $('<span/>').text(i + 1).appendTo($controlNav)
        .click(function () {
            clear();
            if(i < current) {
                flag='prevElement';
            } else if(i > current) {
                flag='nextElement';
            }
            if(i != current) {
                if(o.type == 'repeat'){
                    stopTimer();
                }
                if(i == $element.length) {
                    next = 0;
                }else {
                    next = i;
                }
                change();
                if(o.type == 'repeat'){
                    startTimer();
                }
                flag = 'nextElement';
            }
            stopTimer();
        });
    });
    $controlNav.find('span:first-child').addClass('current');

    if(o.imgHoverStop){
        $container.hover(
            function () {
                stopTimer();
            },
            function () {
                if(stopFlag || !o.autoSlide) {
                    stopTimer();
                }else {
                    startTimer();
                }
            }
        );
    }

    if(o.navHoverStop){
        $prevNav.hover(
            function () {
                stopTimer();
            },
            function () {
                if(stopFlag || !o.autoSlide) {
                    stopTimer();
                }else {
                    startTimer();
                }
            }
        );
        $nextNav.hover(
            function () {
                stopTimer();
            },
            function () {
                if(stopFlag || !o.autoSlide) {
                    stopTimer();
                }else {
                    startTimer();
                }
            }
        );
        $controlNav.hover(
            function () {
                stopTimer();
            },
            function () {
                if(stopFlag || !o.autoSlide) {
                    stopTimer();
                }else {
                    startTimer();
                }
            }
        );
    }

    if(o.autoSlide){
        startTimer();
    }

};

$.fn.uniformHeight = function() {
    var maxHeight = 0;
    this.each(function() {
        var thisHeight = $(this).height();
        if(thisHeight > maxHeight){
            maxHeight = thisHeight;
        }
    });
    $(this).height(maxHeight);
};