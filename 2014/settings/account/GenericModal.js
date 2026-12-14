if (typeof Roblox.GenericModal === "undefined") {
    Roblox.GenericModal = function () {
        var modalProperties = {
            overlayClose: true,
            escClose: true,
            opacity: 80,
            overlayCss: {
                backgroundColor: "#000"
            }
        };
        var _CloseCallBack;
        $(function () {
            $(document).on('click', '.GenericModal .roblox-ok', function () {
                close();
            });
        });

        function open(title, imageURL, message, closeCallBack, isLarge) {
            _CloseCallBack = closeCallBack;
            var modal = $('div.GenericModal').filter(':first');
            modal.find('div.Title').text(title);
            if (imageURL === null) {
                modal.addClass('noImage');
            } else {
                modal.find('img.GenericModalImage').attr('src', imageURL);
                modal.removeClass('noImage');
            }
            modal.find('div.Message').html(message);
            if (isLarge) {
                modal.removeClass('smallModal');
                modal.addClass('largeModal');
            }
            modal.modal(modalProperties);
        }

        function close() {
            $.modal.close();
            if (typeof _CloseCallBack === 'function') {
                _CloseCallBack();
            }
        }
        return {
            open: open
        };
    } ();
}
