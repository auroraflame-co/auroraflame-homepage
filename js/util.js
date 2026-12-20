$(function(){
	
	var headH;
	var tabletW = 749;

	$("#gnb").on("mouseenter", "> ul > li", function(){
		if( $(window).width() > tabletW ){
			$(this).children(".sub_menu").stop().fadeIn().parent().siblings().children(".sub_menu").stop().fadeOut('fast');
			headH = $(this).find('.sub_menu').height() + 120;
			$(this).parents(".h_group").stop().animate({"height": headH},0,'easeOutQuad');
		}
	});
	$("#gnb").on("mouseleave", function(){
		if( $(window).width() > tabletW ){
			$(".h_group").removeClass("on").css("border-bottom","1px solid #d3d3d3");
			$("#gnb > ul > li").parents(".h_group").stop().animate({"height":"60px"},0,function(){
				$("#gnb > ul > li").siblings().children(".sub_menu").hide();
			});
		}
	});

	// GNB키보드 접근
	$("#gnb").on("focusin", "> ul > li > a", function(){
		if( $(window).width() > tabletW ){
			$(this).siblings(".sub_menu").stop().fadeIn().parent().siblings().children(".sub_menu").stop().fadeOut();
			headH = $(this).parent().find('.sub_menu').height() + 120;
			$(".h_group").addClass("on").css("border-bottom","none");
			$(this).parents(".h_group").stop().animate({"height": headH},0,'swing');
		}
	});

	$('.logo_link, #lnb > ul > li:first-child > a').on('focusin', function(){
		if( $(window).width() > tabletW ){
			$(".h_group").removeClass("on").css("border-bottom","1px solid #d3d3d3");
			$("#gnb > ul > li").siblings().children(".sub_menu").hide();
			$("#gnb > ul > li").parents(".h_group").stop().animate({"height":"60px"},0,function(){
				$("#gnb > ul > li").siblings().children(".sub_menu").hide();
			});
		}
	});

	$(document).on('focus', '.visual_next_prev .bx-prev, .visual_next_prev .bx-next, .visual_controls a', function(){
		if( $(window).width() > tabletW ){
			$(".h_group").removeClass("on").css("border-bottom","1px solid #d3d3d3");
			$("#gnb > ul > li").siblings().children(".sub_menu").hide();
			$("#gnb > ul > li").parents(".h_group").stop().animate({"height":"60px"},0,function(){
				$("#gnb > ul > li").siblings().children(".sub_menu").hide();
			});
		}
	});



	// LNB
	$("#lnb").on("mouseenter", "> ul > li", function(){
		$(this).find("> a span").css("background-image", "url(img/sub_menu_arrow.gif)");
		$(this).children("ul").stop().slideDown();
	});
	$("#lnb").on("mouseleave", "> ul > li:not('.current')", function(){
		$(this).find("> a span").css("background-image", "url(img/sub_menu_arrow.gif)");
		$(this).children("ul").stop().slideUp();
	});

	// LNB 키보드 접근
	$("#lnb").on("focusin", "> ul > li > a", function(){
		$("#lnb > ul > li:not('.current') > ul").stop().slideUp();
		$(this).parent().children("ul").stop().slideDown();
	});
	$(".location").on("focusin", "a.depth1", function(){
		$(this).parent().parent("ul").stop().slideUp();
	});


	$('.h_group').append('<div class="backface"></div>')
	$('.btn_offcanvas').on('click', function(e){
		e.preventDefault();
		$('#gnb').fadeIn('fast');
		$('body').toggleClass('open');
		$('.backface').stop().fadeIn('slow');
		$('.suddenly_pop').css({ 'top' : '-30px' });
		$('#header').stop().animate({ 'top' : '0' }, 500, 'linear');
		$('#wrap').stop().animate({ 'paddingTop' : '110px' }, 500, 'linear');
	});

	$('.btn_offcanvas_close').on('click', function(e){
		e.preventDefault();
		$('#gnb').fadeOut('fast');
		$('body').removeClass('open');
		$('.backface').stop().fadeOut('slow');
		$('.btn_offcanvas').focus();
	});

	$(document).on('click touchstart', '.backface', function(e){
		e.preventDefault();
		$('body').removeClass('open');
		$('.backface').stop().fadeOut('slow');
	});
	
	//오프캔버스 이벤트
	$(document).on('click', '#gnb > ul > li > a', function(e){
		e.preventDefault();
		e.stopPropagation();
		if( $(window).width() < tabletW ){
			$('#gnb > ul > li').find('.sub_menu').filter(':not(:animated)').slideUp('fast');
			$('#gnb .sub_menu .two-depth').filter(':not(:animated)').slideUp('fast');
			$(this).parent().find('.sub_menu').filter(':not(:animated)').slideToggle();
			if( $(this).parent().hasClass('current') ){
				$(this).parent().removeClass('current');
				return;
			}
			$('#gnb > ul > li').removeClass('current');
			$(this).parent().toggleClass('current');
		}
	});

	$(document).on('click', '#gnb > ul > li:not(".last") .sub_menu .item1 > a', function(e){
		if( $(window).width() < tabletW ){
			e.preventDefault();
			e.stopPropagation();
			if( $(this).parent().next('.two-depth').length ){
				e.preventDefault();
				$('#gnb .sub_menu .two-depth').filter(':not(:animated)').slideUp('fast');
				$(this).parent().next('.two-depth').filter(':not(:animated)').slideToggle();
			}
		}
	});
	
	$('#gnb .inner ul > li > ul > li.item1 > a').each(function(){
		if( !$(this).parent().next('.two-depth').length ){
			$(this).addClass('nosub');
		}
	});

	$(window).resize(function(){
		var w = $(this).width();
		if( w > tabletW ) {
			$('body').removeClass('open');
			$('.backface').fadeOut();
			$('#gnb > ul > li').removeClass('current');
			$('#gnb .sub_menu').hide();
		}
	});

	// FAMILY SITE
	$(".site_map").on("click", "> div > a", function(e){
		e.preventDefault();
		if($(this).parent().hasClass("current")){
			$(this).parent().removeClass("current");
			$(this).next().stop().slideUp();
		} else {
			$(this).parent().addClass("current");
			$(this).next().stop().slideDown();
			$(this).parent().siblings().find("> ul").stop().slideUp().parent().removeClass("current");
		}
	});

	$(window).on("hashchange", function () {
		window.scrollTo(window.scrollX, window.scrollY - 110);
	});
	
	$.fn.valid();

});

$.fn.valid = function(){ //접근성 검사를 위함.
	if(location.href.indexOf("?valid")<0) return;
	$("img, a, input, iframe").each(function(){
		var $this = $(this);
		if($this.attr("alt")) $('<span class="testBlindAlt">alt='+$this.attr("alt")+'</span>').insertAfter($this);
		if($this.attr("title")) $('<span class="testBlindAlt">title='+$this.attr("title")+'</span>').insertAfter($this);
	})
	$(".blind").addClass("testBlind");
	$("table").find("caption").addClass("testBlind").prepend(function(){ return ("<strong>summary=</strong>"+this.parentNode.summary+"<br /><strong>caption=</strong>") }).end()
	.find("th").append(function(){ if(this.scope){ return ('<span class="testBlind">'+this.scope+'</span>')} });
}