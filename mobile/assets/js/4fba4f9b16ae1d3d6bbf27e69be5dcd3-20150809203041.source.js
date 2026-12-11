;// bundle: PageScripts___d21b726cf37f83f2769c0761b9c513cb_m
;// files: DownloadTheApp.js

;// DownloadTheApp.js
$(function(){$("a.continue-in-app").on("mousedown",function(){var n=$(this);n.attr("href")==="robloxmobile://"&&setTimeout(function(){document.hasFocus&&document.hasFocus()&&(window.location=n.data("backup-url"))},250)})});
