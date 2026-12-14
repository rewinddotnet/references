if (typeof Roblox === "undefined") {
    Roblox = {};
}
if (typeof Roblox.GenericConfirmation === "undefined") {
    Roblox.GenericConfirmation = function () {
        var green = "btn-primary";
        var blue = "btn-neutral";
        var gray = "btn-negative";
        var none = "btn-none";

        var modalProperties = {
            overlayClose: true,
            escClose: true,
            opacity: 80,
            overlayCss: {
                backgroundColor: "#000"
            }
        };


        // Usage: pass in object that overrides defaults
        function open(properties) {
            // Default Property set for 'open'
        var defaults = {
            titleText: "",
            bodyContent: "",
            footerText: "",
            acceptText: Roblox.GenericConfirmation.Resources.yes,
            declineText: Roblox.GenericConfirmation.Resources.No,
            acceptColor: blue,
            declineColor: gray,
            xToCancel: false,
            onAccept: function () { return false; },
            onDecline: function () { return false; },
            onCancel: function () { return false; },
            imageUrl: null,
            allowHtmlContentInBody: false,
            allowHtmlContentInFooter: false,
            dismissable: true,
            fieldValidationRequired: false,
            onOpenCallback: function () { }
        };
            
            properties = $.extend({}, defaults, properties); // merge defaults into passed in properties

            modalProperties.overlayClose = properties.dismissable;
            modalProperties.escClose = properties.dismissable;

            var yesBtn = $('#roblox-confirm-btn');
            yesBtn.html(properties.acceptText + "<span class='btn-text'>" + properties.acceptText + "</span>");
            yesBtn.attr("class", "btn-large " + properties.acceptColor);
            yesBtn.unbind();
            yesBtn.bind('click', function () {
                if (properties.fieldValidationRequired) {
                    btnClickCallbackFirst(properties.onAccept);
                } else {
                    btnClick(properties.onAccept);
                }
                return false;
            });

            var noBtn = $("#roblox-decline-btn");
            noBtn.html(properties.declineText + "<span class='btn-text'>" + properties.declineText + "</span>");
            noBtn.attr("class", "btn-large " + properties.declineColor);
            noBtn.unbind();
            noBtn.bind('click', function () {
                btnClick(properties.onDecline);
                return false;
            });

            $('[data-modal-handle="confirmation"] div.Title').text(properties.titleText);

            var modal = $("[data-modal-handle='confirmation']");
            if (properties.imageUrl == null) {
                modal.addClass('noImage');
            } else {
                modal.find('img.GenericModalImage').attr('src', properties.imageUrl);
                modal.removeClass('noImage');
            }

            if (properties.allowHtmlContentInBody)
                $("[data-modal-handle='confirmation'] div.Message").html(properties.bodyContent);
            else
                $("[data-modal-handle='confirmation'] div.Message").text(properties.bodyContent);

            //Remove extra spacing introduced by the footer if there is no footer
            if ($.trim(properties.footerText) == "") {
                $('[data-modal-handle="confirmation"] div.ConfirmationModalFooter').hide();
            }
            else {
                $('[data-modal-handle="confirmation"] div.ConfirmationModalFooter').show();
            }
            if (properties.allowHtmlContentInFooter)
                $('[data-modal-handle="confirmation"] div.ConfirmationModalFooter').html(properties.footerText);
            else
                $('[data-modal-handle="confirmation"] div.ConfirmationModalFooter').text(properties.footerText);

            $("[data-modal-handle='confirmation']").modal(modalProperties);

            var cancelBtn = $("a.genericmodal-close");
            cancelBtn.unbind();
            cancelBtn.bind('click', function () {
                btnClick(properties.onCancel);
                return false;
            });
            if (!properties.xToCancel) {
               cancelBtn.hide();           
            }
            

            properties.onOpenCallback();
        }

        function close(id) {
            if (typeof id !== 'undefined') {
                $.modal.close(id);
            } else {
                $.modal.close();
            }
        }

        function btnClick(callBack) {
            close();
            if (typeof callBack === 'function') {
                callBack();
            }
        }

        function btnClickCallbackFirst(callBack) {
            if (typeof callBack === 'function') {
                var returnVal = callBack();
                if (returnVal !== 'undefined') {
                    if (returnVal == false) {
                        return false;
                    }
                }
            }
            close();
        };

        return {
            open: open,
            close: close,

            green: green,
            blue: blue,
            gray: gray,
            none: none
        };
    } ();
}
