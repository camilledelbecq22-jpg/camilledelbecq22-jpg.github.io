/*
	Mini main.js pour CyberVitrine (template Hyperspace de HTML5 UP).
	Si tu as le vrai assets/js du template Hyperspace, tu peux le remettre a la place.
*/
(function($) {
	var $window = $(window), $body = $('body');

	// Affiche la page une fois chargee.
	$window.on('load', function() {
		window.setTimeout(function() { $body.removeClass('is-preload'); }, 100);
	});

	// Images des sections "spotlights" : l'image devient le fond.
	$('.spotlights > section').each(function() {
		var $image = $(this).find('.image'), $img = $image.find('img'), x;
		$image.css('background-image', 'url(' + $img.attr('src') + ')');
		if (x = $img.data('position')) $image.css('background-position', x);
		$img.hide();
	});

	// Defilement doux vers les ancres (#...).
	$('a.scrolly, #sidebar a[href^="#"]').on('click', function(e) {
		var h = $(this).attr('href');
		if (!h || h.charAt(0) != '#' || h.length < 2 || !$(h).length) return;
		e.preventDefault();
		$('html, body').animate({ scrollTop: $(h).offset().top }, 700);
	});

	// Lien actif dans le menu selon la section visible.
	var $links = $('#sidebar nav a');
	function update() {
		var pos = $window.scrollTop() + $window.height() / 3, cur = null;
		$links.each(function() {
			var $t = $($(this).attr('href'));
			if ($t.length && $t.offset().top <= pos) cur = this;
		});
		$links.removeClass('active');
		if (cur) $(cur).addClass('active');
	}
	$window.on('scroll resize load', update);
})(jQuery);
