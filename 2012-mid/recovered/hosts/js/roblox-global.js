(function($) {
	$(document).ready(function() {
		//$("#menuMain").parent().addClass("scrolly");				
		$.waypoints.settings.scrollThrottle = 30;
		
		
		
		$("#menuMain").waypoint(function(event, direction) {
			if (direction === 'down') {
				$("#wrapper").attr("class","sticky");
			}
			else {
				$("#wrapper").attr("class","scrolly");
			}			
			event.stopPropagation();
		});
		

		/*
		$('#wrapper').waypoint(function(event, direction) {
			$("#wrapper").toggleClass('sticky', direction === "down");
			event.stopPropagation();
		});
		*/
	
		$(".copyright").click(
			function(){
				return false;
			}
		);
		

		$(".widget_subpages_navigation .children li.subpages-navi-node:contains('Check Back Soon')").html("Check Back Soon");

/*
		//ADD AN ID TO EACH LI IN THE SIDEBAR NAV (TO ALLOW FOR SPECIFIC STYLING OF EACH ITEM)
		$('.subpages-navi li').each(function(index) {
			var $menuHref = $(this).find("a").attr("href");
			var $menuHrefArray = $menuHref.split('/');
			var $menuId = $menuHrefArray.pop();
			$(this).attr("id", $menuId);
		});	
*/
		
	});
})(jQuery);