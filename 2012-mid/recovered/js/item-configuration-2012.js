var MyItemPage = new function () {
    var MinMarketplaceFeeRobux;
    var MinMarketplaceFeeTickets;

    function GetMarketplaceFee(currencyType) {
        var fee,
            minimumFee,
            itemPrice,
            derivedFee;

        switch (currencyType) {
            case "Robux":
                minimumFee = MinMarketplaceFeeRobux;
                itemPrice = $('.PricingField_Robux [type=text]').val();
                derivedFee = Math.round(itemPrice / 10.0);
                break;
            case "Tickets":
                minimumFee = MinMarketplaceFeeTickets;
                itemPrice = $('.PricingField_Tickets [type=text]').val();
                derivedFee = Math.round(itemPrice / 10.0);
                break;
        }

        if (derivedFee > minimumFee)
            fee = derivedFee;
        else
            fee = minimumFee;

        return fee;
    }
    function GetUserProfit(currencyType) {
        var itemPrice;
        switch (currencyType) {
            case "Robux":
                itemPrice = $('.PricingField_Robux [type=text]').val();
                break;
            case "Tickets":
                itemPrice = $('.PricingField_Tickets [type=text]').val();
                break;
        }
        return itemPrice - GetMarketplaceFee(currencyType);
    }

    function TogglePlayerLimits(show) {
        if (show) {
            //alert("Public On");
            $("#PlayerLimitDefault").hide(); //.slideUp(slow);
            $("#PlayerLimitOptions").show('clip', "slow"); //.slideDown(slow);
        }
        else /*if ($("#PlayerLimitDefault").css('display') === "none")*/{
            //alert("Personal On");
            $("#PlayerLimitOptions").hide();
            $("#PlayerLimitDefault").show('clip', "slow");
        }
    }

    function ToggleLoadingPersonalServer(show, personalClientId, publicClientId) {
        if (show) {
            $(publicClientId).hide("fast");
            TogglePlayerLimits(false);
            if ($(personalClientId).css("display") !== "none") {
                $(personalClientId).hide('fast');
            }
            $("#LoadingPersonalServer").show('clip', "fast");
        }
        else {
            $("#LoadingPersonalServer").hide();
        }
    }
    function CalculateFeeAndProfit(currency) {
        switch (currency) {
            case 'Robux':
                $('.PricingField_Robux [type="text"]').removeAttr('disabled');
                $('.MarketplaceFeeInRobuxLabel').html(GetMarketplaceFee('Robux'));
                $('.UserProfitInRobuxLabel').html(GetUserProfit('Robux'));
                break;
            case 'Tickets':
                $('.PricingField_Tickets [type="text"]').removeAttr('disabled');
                $('.MarketplaceFeeInTicketsLabel').html(GetMarketplaceFee('Tickets'));
                $('.UserProfitInTicketsLabel').html(GetUserProfit('Tickets'));
                break;
        }


    }
    function ClearText(currency) {
        switch (currency) {
            case 'Robux':
                if (!$('.PricingField_Robux [type=checkbox]').attr('checked')) {
                    $('.PricingField_Robux [type="text"]').val('');
                    $('.PricingField_Robux [type="text"]').attr('disabled', 'disabled');
                    $('.MarketplaceFeeInRobuxLabel').html("---");
                    $('.UserProfitInRobuxLabel').html("---");
                }
                break;
            case 'Tickets':
                if (!$('.PricingField_Tickets [type=checkbox]').attr('checked')) {
                    $('.PricingField_Tickets').children('[type="text"]').val('');
                    $('.PricingField_Tickets').children('[type="text"]').attr('disabled', 'disabled');
                    $('.MarketplaceFeeInTicketsLabel').html("---");
                    $('.UserProfitInTicketsLabel').html("---");
                }
                break;
        }
    }

    ResizeFieldSet = function (newWidth, newHeight) {
        var options = { to: { height: newHeight} };
        $("#PlaceAccessOptionsField").css({ 'height': newHeight, "display": "block" });
    }

    this.SelectPlaceType_Public = function (personalClientId, publicClientId, publicAccessId, privateAccessId, personalHelpId) {
        setTimeout(function () {
            TogglePlayerLimits(true);
        }, 1);
        //ResizeFieldSet(0, '75px');
        $(personalClientId).hide(); //.slideUp(slow);
        $(publicClientId).show('clip', "fast"); //.slideDown(slow);
        $("#" + personalHelpId).hide();
        if ($(publicAccessId).attr('checked') === false && $(privateAccessId).attr('checked') === false) {
            $(publicAccessId).attr('checked', true);
        }
    }

    this.SelectPlaceType_Personal = function (isValidUser, personalClientId, publicClientId, personalHelpId) {
        if (!isValidUser) {
            showBCOnlyModal("BCOnlyModalPersonalServer");
            return false;
        }
        else /*if ($(personalClientId).css('display') === "none")*/{
            //ResizeFieldSet(0, '280px');
            /*setTimeout(function () {
            $(publicClientId + ":visible").removeAttr("style").fadeOut("fast"); //.hide();				
            }, 1);*/
            /*
            $(publicClientId).hide("slow");
            setTimeout(function () {
            TogglePlayerLimits(false);
            }, 1);
            setTimeout(function () {
            $(personalClientId).show("fast");
            }, 400);
            */
            setTimeout(function () {
                TogglePlayerLimits(false);
            }, 1);
            $(publicClientId).hide("slow", function () {
                $(personalClientId).show("fast");
            });
            $("#" + personalHelpId).show();
            return true;
        }
    }
    this.Initialize = function (minMarketplaceFeeRobux, minMarketplaceFeeTickets) {

        MinMarketplaceFeeRobux = minMarketplaceFeeRobux;
        MinMarketplaceFeeTickets = minMarketplaceFeeTickets;

        //variables
        var SellThisItemCheckbox = $('.SellThisItemRow').children('[type="checkbox"]');
        var PricingPanel = $('.PricingPanel');
        var TicketsCheckBox = $('.PricingField_Tickets [type=checkbox]');
        var RobuxCheckBox = $('.PricingField_Robux [type=checkbox]');
        var TicketsTextBox = $('.PricingField_Tickets [type=text]');
        var RobuxTextBox = $('.PricingField_Robux [type=text]');
        var MarketFeeRobux = $('.MarketplaceFeeInRobuxLabel');
        var MarketFeeTickets = $('.MarketplaceFeeInTicketsLabel');
        var RobuxProfit = $('.UserProfitInRobuxLabel');
        var TicketsProfit = $('.UserProfitInTicketsLabel');

        //initialization of page
        ClearText('Robux');
        ClearText('Tickets');

        if (SellThisItemCheckbox.attr('checked')) {
            PricingPanel.show();
            if (RobuxCheckBox.attr('checked')) {
                CalculateFeeAndProfit('Robux');
            }
            if (TicketsCheckBox.attr('checked')) {
                CalculateFeeAndProfit('Tickets');
            }
        }
        else {
            PricingPanel.hide();
            TicketsTextBox.attr('checked', false);
            RobuxTextBox.attr('checked', false);
        }

        //change check
        var madeChanges = false;

        $('.PersonalServerAccessCtrls input,select').change(function () { madeChanges = true; });
        $('.papListRemoveUserIcon').click(function () { madeChanges = true; });
        $('.SaveButton').click(function () { window.onbeforeunload = null; });

        window.onbeforeunload = function () {
            if (madeChanges)
                return "Your changes have not been saved.";
        }

        //handlers
        RobuxCheckBox.click(function () {
            if ($(this).attr('checked')) {
                RobuxTextBox.val('1');
                CalculateFeeAndProfit('Robux');
            }
            else {
                ClearText('Robux');
            }
        });
        TicketsCheckBox.click(function () {
            if ($(this).attr('checked')) {
                TicketsTextBox.val('1');
                CalculateFeeAndProfit('Tickets');
            }
            else {
                ClearText('Tickets');
            }
        });
        RobuxTextBox.keyup(function () {
            CalculateFeeAndProfit('Robux');
        });
        TicketsTextBox.keyup(function () {
            CalculateFeeAndProfit('Tickets');
        });
        $('.PublicDomainRow [type="checkbox"]').click(function () {
            if ($(this).attr('checked')) {
                SellThisItemCheckbox.attr('checked', false);
                RobuxCheckBox.attr('checked', false);
                TicketsCheckBox.attr('checked', false);
                PricingPanel.hide();
                ClearText('Tickets');
                ClearText('Robux');
            }
            else if (SellThisItemCheckbox.attr('checked')) {
                PricingPanel.show();
            }
        });
        SellThisItemCheckbox.click(function () {
            if ($(this).attr('checked')) {
                $('.PublicDomainRow [type="checkbox"]').attr('checked', false);
                PricingPanel.show();
                ClearText('Tickets');
                ClearText('Robux');
            }
            else {
                TicketsCheckBox.attr('checked', false);
                RobuxCheckBox.attr('checked', false);
                PricingPanel.hide();
            }
            $('.MembershipLevelSettings :radio').attr("disabled", true)

        });
    }

    this.GetOrCreatePlace = function (isValidUser, personalClientId, publicClientId) {
        ToggleLoadingPersonalServer(true, personalClientId, publicClientId);
        $.ajax({
            type: "POST",
            async: true,
            cache: true,
            timeout: 50000,
            url: "/My/GetOrCreatePlace.ashx",
            success: function (data, txtStatus, jqXHR) {
                alert("callback");
                if (data != null) {
                    alert("Return from handler: " + data);
                    ToggleLoadingPersonalServer(false);
                    MyItemPage.SelectPlaceType_Personal(isValidUser, personalClientId, publicClientId);
                }
            }
        });
    }
};