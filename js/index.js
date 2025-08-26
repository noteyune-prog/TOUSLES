$(function () {
  $('.menu-wrap > li').on('mouseenter', function () {
    $(this).children('ul').stop().slideDown(200);
  });

  $('.menu-wrap > li').on('mouseleave', function () {
    $(this).children('ul').slideUp(200);
  });
  $(window).scroll(function(){
    if($(this).scrollTop() >=300) {
      $('.menu-wrap').addClass('scroll')
    }else{
      $('.menu-wrap').removeClass('scroll')
    }
  })
});