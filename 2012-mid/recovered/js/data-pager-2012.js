/*
    List of parameters:
    totalItems  - total items in dataset
    itemsPerPage - number of items shown at a time
    itemContainerDivID - id of the div that will contain the data objects
    pagerContainerDivID - id of the div that will contain the paging controls
    GetItemsPaged_Function - javascript function that will make the request for the objects. It is assumed the function will return itemsPerPage number of items
    ItemFormatter_Function(obj) - javascript function that takes in one of the objects returned in the GetItemsPaged function, and expects a string of html to
         append to the itemContainer div
    ItemFormatterCallback_Function(obj) - javascript function that is called after each item is appended to the html markup. If something must be done (event
        binding, string shortening) after the item is inserted into the page, this is where it is done. The same object that is passed to the ItemFormatter
        function is passed to this one.
*/

function DataPager(totalItems, itemsPerPage, itemContainerDivID, pagerContainerDivID, GetItemsPaged_Function, ItemFormatter_Function,ItemFormatterCallback_Function) {
    
    if (!(this instanceof DataPager)) {
        return new DataPager(totalItems, containerDivID, GetItemsPaged_Function, ItemFormatter_Function);
    }

    var totalItems = totalItems;
    var itemsPerPage = itemsPerPage;
    var currentPage = 1;
    var maxPage = Math.ceil(totalItems / itemsPerPage);
    var itemContainerDiv = $('#' + itemContainerDivID);
    var pagerContainerDiv = $('#' + pagerContainerDivID);
    var getItemsPaged = GetItemsPaged_Function;
    var itemFormatter = ItemFormatter_Function;
    var itemFormatterCallback = ItemFormatterCallback_Function;

    function pagingClick() {
        elem = $(this);
        if (elem.hasClass('disabled')) {
            return;
        }

        currentPage = parseInt(currentPage,10);
        switch (elem.html()) {
            case 'First':
                currentPage = 1;
                break;
            case 'Previous':
                currentPage -= 1;
                break;
            case 'Next':
                currentPage += 1;
                break;
            case 'Last':
                currentPage = maxPage;
                break;
            default:
                currentPage = elem.html();
                break;
        }

        if (currentPage < 1)
            currentPage = 1;
        if (currentPage > maxPage)
            currentPage = maxPage

        itemContainerDiv.html('<div class="loading"></div>');
        getItemsPaged((currentPage - 1) * itemsPerPage, itemsPerPage);
    };

    var update = function (data) {
        itemContainerDiv.html('');

        if (data == null || data.length == 0) {
            itemContainerDiv.append(itemFormatter(data));
            return;
        }
        for (var i = 0; i < data.length; i++) {
            itemContainerDiv.append(itemFormatter(data[i]));
            itemFormatterCallback(data[i]);
        }
        itemContainerDiv.append('<div style="clear:both;"></div>');

        pagerContainerDiv.find(".disabled").removeClass('disabled');
        pagerContainerDiv.find(":contains('" + currentPage + "')").addClass('disabled'); //how to differentiate 10 and 1?
        var pagingBtns = pagerContainerDiv.find('[pagingaction]');
        if (currentPage == 1) {
            pagerContainerDiv.find('[pagingaction="First"]').addClass('disabled');
            pagerContainerDiv.find('[pagingaction="Previous"]').addClass('disabled');
            pagerContainerDiv.find('[pagingaction="Next"]').removeClass('disabled');
            pagerContainerDiv.find('[pagingaction="Last"]').removeClass('disabled');
        }
        if (currentPage == maxPage) {
            pagerContainerDiv.find('[pagingaction="First"]').removeClass('disabled');
            pagerContainerDiv.find('[pagingaction="Previous"]').removeClass('disabled');
            pagerContainerDiv.find('[pagingaction="Next"]').addClass('disabled');
            pagerContainerDiv.find('[pagingaction="Last"]').addClass('disabled');
        }
    };

    //construct pager
    (function () {
        getItemsPaged(0, itemsPerPage);
        if (totalItems > itemsPerPage) {
            pagerspan = $('<span></span>').append('<a class="disabled" pagingaction="First">First</a><a class="disabled" pagingaction="Previous">Previous</a><a class="disabled" pagingaction="PageNum">1</a>');
            for (var i = itemsPerPage; i < totalItems; i += itemsPerPage) {
                pagerspan.append('<a pagingaction="PageNum">' + ((i / itemsPerPage) + 1) + '</a>');
            }
            pagerspan.append('<a pagingaction="Next">Next</a><a pagingaction="Last">Last</a>');
            pagerspan.children().each(function () {
                $(this).bind('click', pagingClick);
            });
            pagerContainerDiv.append($('<div class="JSPager_Container"></div>').append(pagerspan));
        }
    })();


    return {
        getItemsPaged: getItemsPaged,
        update: update
    };
    
}
