$ = jQuery;
$(document).ready(function(){

  // $('a[href^="#"]')
  $('a.inline-link').on('click',function (e) {
	    e.preventDefault();

	    var target = this.hash;
	    var $target = $(target);

	    $('html, body').stop().animate({
	        'scrollTop': $target.offset().top
	    }, 900, 'swing', function () {
	        window.location.hash = target;
	    });
	});

  // NAVBAR
  $(window).scroll(function(){
    var scrollTarget = 100;
    var sidebarScrollTarget = 270;
    var scrollHeight = $(this).scrollTop();
    // console.log(scrollHeight);
    if ( scrollHeight >= scrollTarget ) {
      $(".navbar").css('background','white');
    } else {
      $(".navbar").css('background','rgba(225,225,225,.75)');
    }

    if ( scrollHeight >= sidebarScrollTarget ) {
      $('.page-sidebar').css({
        'position': 'fixed',
        'top': '100px'
      });
    } else {
      $('.page-sidebar').css({
        'position': 'relative',
        'top': '-20px'
      });
    }

    if ( $(window).width() <= 768 ) {
      if ( scrollHeight >= scrollTarget ) {
        $("a#floating-menu").fadeIn();
      } else {
        $("a#floating-menu").hide();
      }
    }

  });

  // HOW WE WORK LINKS
  $(".work-parent .menu a").click(function(event) {
    event.preventDefault();
  });

  $('.competitive-analysis').show();
  $('.beta-test-solution').hide();
  $('.transition-management').hide();
  $('.project-management').hide();
  $('.customer-relationship-management').hide();

  $('.competitive-analysis-link').on('click', function(){
    $('.competitive-analysis').show();
    $('.beta-test-solution').hide();
    $('.transition-management').hide();
    $('.project-management').hide();
    $('.customer-relationship-management').hide();
  });

  $('.beta-test-solution-link').on('click', function(){
    $('.competitive-analysis').hide();
    $('.beta-test-solution').show();
    $('.transition-management').hide();
    $('.project-management').hide();
    $('.customer-relationship-management').hide();
  });

  $('.transition-management-link').on('click', function(){
    $('.competitive-analysis').hide();
    $('.beta-test-solution').hide();
    $('.transition-management').show();
    $('.project-management').hide();
    $('.customer-relationship-management').hide();
  });

  $('.project-management-link').on('click', function(){
    $('.competitive-analysis').hide();
    $('.beta-test-solution').hide();
    $('.transition-management').hide();
    $('.project-management').show();
    $('.customer-relationship-management').hide();
  });

  $('.customer-relationship-management-link').on('click', function(){
    $('.competitive-analysis').hide();
    $('.beta-test-solution').hide();
    $('.transition-management').hide();
    $('.project-management').hide();
    $('.customer-relationship-management').show();
  });

  // IF WINDOW IS LESS THAN 768px
  if ( $(window).width() <= 768 ) {
    $('.nav-items').hide();
    // HOW WE WORK SECTION
    $('.competitive-analysis').show();
    $('.beta-test-solution').show();
    $('.transition-management').show();
    $('.project-management').show();
    $('.customer-relationship-management').show();
  } else {
    $('.nav-items').show();
  }

  // HIDE MOBILE MENU
  $('a.close').click(function(event){
    event.preventDefault();
    $('#nav-items').fadeOut(200);
  });

  if ( $(window).width() <= 768 ) {
    $("a.about").on('click', function(){
      $(".about-sub").slideToggle();
    });
    $("a.services").on('click', function(){
      $(".services-sub").slideToggle();
    });
    $("a.data-security").on('click', function(){
      $(".data-security-sub").slideToggle();
    });
  }

  if ($(window).width() <= 768) {
    $("#nav-items .dropdown ul li").on('click', function(){
      $("#nav-items").fadeOut();
    });
  }

  // SHOW MOBILE MENU
  $('a#hamburger, a#floating-menu').click(function(event){
    event.preventDefault();
    $('#nav-items').fadeIn(200);
  });

  if ( window.location.search.indexOf('sent') > -1 ) {
    $('.alert').css('display', 'block');
    setTimeout(()=>{
      $('.alert').fadeOut();
    }, 3000);
  }

});
