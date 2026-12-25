// Array.indexOf( value, begin, strict ) - Return index of the first element that matches value
[].indexOf || (Array.prototype.indexOf = function(v)
{
    for (var i = 0, l = this.length; i < l; i++)
    {
        if (Number(this[i]) === Number(v)) { return i; }
    }
    return -1;
});

function LoadSets()
{
    // Give it half a second to load the sets.  If it's stalling longer than that, throw up a "Loading..." sign
    window.setTimeout(function()
    {
        if (!$('#setTabs').is(":visible"))
        {
            $('#LoadingSets').show();
        }
    }, 1000);


    // Get our sets
    var setRetrievalType = "getsets";
    if (currentSetView == SubscribedSetView)
        setRetrievalType = "getsubscribedsets";

    $.getJSON("/Sets/SetHandler.ashx?rqtype=" + setRetrievalType + "&maxsets=10",
        function(data) {
            $('#LoadingSets').hide();

            // Populate our tabs
            var innerHtml = "";
            if (data.length < 1) {
                if (currentSetView == MySetView) {
                    ToggleViews('HasNoOwnedSetsPanel');
                }
                else if (currentSetView == SubscribedSetView) {
                    ToggleViews('HasNoSubscribedSetsPanel');
                }
            }
            else {
                ToggleViews('HasSetPanel');

                // Create the set tabs
                for (var i = 0; i < data.length; i++) {
                    var AssetSet = data[i];
                    var id = AssetSet.ID;
                    var name = AssetSet.Name;
                    name = ShortenSetName(name);
                    setIdList[currentSetView].push(id);
                    currentPage[currentSetView].push(0);
                    innerHtml += "<li id='setTabsListli" + id + "'>";
                    innerHtml += "<a id='setTab_" + id + "' onclick='PopulateSet(" + id + ");' >" + name + "</a></li>";
                }
                // Add "Create Set" tab
                if (currentSetView == MySetView) {
                    innerHtml += "<li id='createSetTab'" + (data.length - 1 < maxSetsAllowed ? '' : "style='display: none;'") + ">";
                    innerHtml += "<a style='background: #a3514f; margin-right: 0px; font-size: 16px; font-weight: bold; width: 50px; cursor: pointer' ";
                    innerHtml += "onclick =\"$('.createSetPanelPopup').show(); \">Create</a>";
                    innerHtml += "</li>";
                }
                // Add "Find Set" tab
                else if (currentSetView == SubscribedSetView) {
                    innerHtml += "<li id='findSetTab'>";
                    innerHtml += "<a style='background: #a3514f; margin-right: 0px; font-size: 16px; font-weight: bold; width: 50px; cursor: pointer' ";
                    innerHtml += "href='/catalog.aspx?m=AssetSets&q='>Find</a>";
                    innerHtml += "</li>";
                }

                // Populate tabs
                $('#setTabsList').html(innerHtml);

                // Populate first set
                PopulateSet(data[0].ID);
            }
        });
}
function ShortenSetName(name)
{
    if (name.length > 15)
    {
        return name.substring(0, 12) + '...';
    }
    return name;
}
function ToggleViews(viewNameToDisplay)
{
    $('#HasSetPanel').hide();
    $('#HasNoSubscribedSetsPanel').hide();
    $('#HasNoOwnedSetsPanel').hide();
    $('#' + viewNameToDisplay).show();
    if (viewNameToDisplay == 'HasSetPanel')
    {
        $('#setTabs').show();
    }
}
function PopulateSet(setId)
{
    // Deselect current button
    $('.catalog_navselected').removeClass('catalog_navselected');
    // Change to selected button style
    $('#setTab_' + setId).attr('class', 'catalog_navselected'); 

    // set our currentsetid
    currentSetId[currentSetView] = setId;

    // Empty the current items
    $('#AssetSetItems').html("");

    // Throw up a loading symbol if it's been more than half a second
    window.setTimeout(function()
    {
        if ($('#AssetSetItems').is(':empty'))
        {
            $('#AssetSetItems').append("<div style='text-align: center'>");
            $('#AssetSetItems').append("<span style='font-size: 24px; font-weight: bold'>Loading...</span><br/>");
            $('#AssetSetItems').append("<img src='/images/spinners/spinner100x100.gif' alt='Loading...' /></div>");
        }
    }, 500);

    LoadAssetSetItems(setId);
    LoadSetInfo(setId);
}
function LoadAssetSetItems(setId)
{
    // Make a request to get the setitems for a set
    // Set all of their images to a default one as we asynchronously get the actual thumbnails
    var index = setIdList[currentSetView].indexOf(currentSetId[currentSetView]);
    $.getJSON(
        "/Sets/SetHandler.ashx?rqtype=getsetitems&startRowIndex=" + currentPage[currentSetView][index] * numItemsShownPerPage
        + "&maximumRows=" + numItemsShownPerPage
        + "&setid=" + setId,
        function(objects) {
            if (objects !== null) {
                if (objects.length > 0 && objects[0].error) {
                    //errorCode = parseInt(data.substr(6, 4), 10);
                    // Set mustve been deleted
                    $('#AssetSetItems').html("<span style='font-size: 20px; font-weight: bold'>This set does not exist...</span>");
                    if (currentSetView == SubscribedSetView) {
                        $('#AssetSetItems').append("<span style='font-size: 20px; font-weight: bold'>Unsubscribing...</span>");
                        $('#AssetSetItems').append("<img src='/images/spinners/spinner100x100.gif' alt='Unsubscribing...' />");
                        window.setTimeout(function() { PopulateSetAfterDeletionOrUnSubscribing(setId); }, 3000);
                    }
                }
                else {
                    var imagesHtml = "";
                    if (objects.length <= numItemsPerRow) {
                        $('#AssetSetItems').css("height", "400px");
                    }
                    else {
                        $('#AssetSetItems').css("height", "");
                    }
                    if (objects.length < 1) {
                        $('#AssetSetItems').html("<span style='font-size: 20px; font-weight: bold'>This set contains no items...</span>");
                        if (currentSetView == MySetView) {
                            $('#AssetSetItems').append("&nbsp&nbsp<a style='font-size: 16px' href='/Catalog.aspx?m=PublicDomain&c=10&t=PastWeek&d=All&q=&mn=-9223372036854775808&mx=9223372036854775807'>Add some now</a>");
                        }
                    }
                    else {

                        for (var i = 0; i < objects.length; i++) {
                            var AssetSetItem = objects[i];
                            if (i != 0 && i % numItemsPerRow == 0)
                                imagesHtml += "<br/>";
                            var assetVersionId = AssetSetItem.AssetVersionID;
                            var itemname = AssetSetItem.Name;
                            var assetSetItemID = AssetSetItem.ID;
                            var isNewerVersionAvailable = (AssetSetItem.NewerVersionAvailable == "True");
                            imagesHtml += GenerateAssetSetItemHtml(assetVersionId, itemname, assetSetItemID, isNewerVersionAvailable);
                        }
                        $('#AssetSetItems').html(imagesHtml);
                        if (currentSetView == MySetView) {
                            ApplyNewVersionAvailableDropDownJS();
                        }
                    }
                }
            }

        });
}
function LoadSetInfo(setId)
{
    $('#SetURL').hide();

    $.getJSON(
    "/Sets/SetHandler.ashx?rqtype=getsetinfo&setid=" + setId,
    function(object) {

        // Get our JSON response object
        if (object.error && object.error.substr(0, 6) == "ERROR_") {
            $('#SetInfoPanelDiv').html("Set does not exist.");
            //errorCode = parseInt(text.substr(6, 4), 10);
        }
        else {

            var assetSet = object[0];
            var user = object[1];
            var numItems = object[2];
            var setName = assetSet.Name;
            var setDesc = assetSet.Description;
            var creatorUserId = user.ID;
            var creatorName = user.Name;
            var imageAssetId = assetSet.ImageAssetID;
            totalNumberOfItemsInCurrentSet = numItems.TotalNumAssetsInSet;
            var isSubscribable = assetSet.IsSubscribable;
            var subscriberCount = assetSet.SubscriberCount;
            var created = assetSet.Created;

            RenderPaging();

            var ownersName;
            if (currentSetView == MySetView) {
                ownersName = myRobloxUserName;
            }
            else {
                ownersName = creatorName;
            }
            $('#SubscriberCount').html(subscriberCount);

            $('#isloaded').val("false");
            $('#OwnerName').html(ownersName + "'s");

            $('#SetNameEditable').val(setName);
            $('#' + setNameClientID).html(setName);
            $('#SetDescriptionEditable').val(setDesc);
            $('#' + setDescClientID).html(setDesc);

            if (!isSubscribable) {
                $('#PrivateSetText').show();
            }
            else {
                $('#setIdForUrl').html(setId);
                $('#SetURL').show();
                $('#PrivateSetText').hide();
            }

            // Add a spinner if it's taking a while
            window.setTimeout(function() {
                if ($('#isloaded').val() == "false") {
                    $('#assetSetImageThumbnail').attr("src", "/images/spinners/spinner100x100.gif");
                }
            }, 750);

            GetSetAssetImageThumbnail(imageAssetId);
        }
    });
}
function ApplyNewVersionAvailableDropDownJS()
{
    $('.newVersionInfo').each(
        function()
        {
            // options    
            var distance = 10;
            var time = 250;
            var hideDelay = 250;
            var hideDelayTimer = null;
            // tracker    
            var beingShown = false;
            var shown = false;
            var trigger = $('.NewVersionAvailableText', this);
            var popup = $('.NewVersionDropDown', this);
            // set the mouseover and mouseout on both element    
            $([trigger.get(0), popup.get(0)]).mouseover(function()
            {
                // stops the hide event if we move from the trigger to the popup element      
                if (hideDelayTimer)
                {
                    clearTimeout(hideDelayTimer);
                }
                // don't trigger the animation again if we're being shown, or already visible      
                if (beingShown || shown)
                {
                    return;
                }
                else
                {
                    beingShown = true;
                    // reset position of popup box        
                    popup.css({
                        top: 0,
                        left: 50,
                        display: 'block' // brings the popup back in to view 
                    })
                    // (we're using chaining on the popup) now animate it's opacity and position        
                     .animate({
                         left: '+=' + distance + 'px'
                     }, time, 'swing', function()
                     {
                         // once the animation is complete, set the tracker variables          
                         beingShown = false;
                         shown = true;
                     });
                }
            }).mouseout(function()
            {
                // reset the timer if we get fired again - avoids double animations      
                if (hideDelayTimer)
                {
                    clearTimeout(hideDelayTimer);
                }
                // store the timer so that it can be cleared in the mouseover if required      
                hideDelayTimer = setTimeout(function()
                {
                    hideDelayTimer = null;
                    popup.animate({
                        left: '+=' + distance + 'px'
                    }, time, 'swing', function()
                    {
                        // once the animate is complete, set the tracker variables
                        shown = false;
                        // hide the popup entirely after the effect (opacity alone doesn't do the job)
                        popup.css('display', 'none');
                    });
                }, hideDelay);
            });
        });
}
function GetThumbnail(assetVersionId, divId, attemptCount)
{
    $.get(
        "/Thumbs/RawAsset.ashx?AssetVersionID=" + assetVersionId + "&Width=110&Height=110&ImageFormat=png",
        function(data)
        {
            if (data !== null)
            {
                if (data == "PENDING")
                {
                    if (attemptCount < 4)
                    {
                        window.setTimeout(function() { GetThumbnail(assetVersionId, divId, attemptCount + 1); }, 3000);
                    }
                    return;
                }
                $('#img_' + divId).attr("src", data);
            }
        });
}
function GetSetAssetImageThumbnail(assetId)
{
    $.get(
        "/Thumbs/RawAsset.ashx?AssetID=" + assetId + "&Width=110&Height=110&ImageFormat=png",
        function(data)
        {
            if (data !== null)
            {
                if (data == "PENDING")
                {
                    window.setTimeout(function() { GetSetAssetImageThumbnail(assetId); }, 2000);
                    return;
                }
                $('#assetSetImageThumbnail').attr("src", data);
                $('#SetInfoPanelDiv').css('height', '');
                $('#isloaded').val("true");
            }
        });
}
function RemoveSetItem(assetSetItemId, divId)
{
    $('#' + divId).append("<img src='/images/spinners/spinner16x16.gif' />");
    $('#removeButton_' + assetSetItemId).attr('disabled', true);

    $.get("/Sets/SetHandler.ashx?rqtype=removefromset&assetSetItemId=" + assetSetItemId,
    function(data)
    {
        if (data !== null)
        {
            // Remove the item from the list
            $('#' + divId).remove();
        }
    });
}
function RenderPaging()
{
    var index = setIdList[currentSetView].indexOf(currentSetId[currentSetView]);
    if ((currentPage[currentSetView][index] + 1) * numItemsShownPerPage < totalNumberOfItemsInCurrentSet)
    {
        $('#NextButton').show();
    }
    else
    {
        $('#NextButton').hide();
    }

    if (currentPage[currentSetView][index] > 0)
    {
        $('#PreviousButton').show();
    }
    else
    {
        $('#PreviousButton').hide();
    }
}
function NextPage_Click()
{
    var index = setIdList[currentSetView].indexOf(currentSetId[currentSetView]);
    currentPage[currentSetView][index]++;
    RenderPaging();
    LoadAssetSetItems(currentSetId[currentSetView]);
}
function PreviousPage_Click()
{
    var index = setIdList[currentSetView].indexOf(currentSetId[currentSetView]);
    currentPage[currentSetView][index]--;
    RenderPaging();
    LoadAssetSetItems(currentSetId[currentSetView]);
}
function GenerateAssetSetItemHtml(assetVersionId, itemname, assetSetItemId, isNewerVersionAvailable)
{
    var html = "";
    var divId = 'div_setitem_' + assetSetItemId;
    html += "<div style='width: 115px; height:200px; float: left; margin: 10px' id='" + divId + "'>";
    html += "<a href='/item.aspx?setItemId=" + assetSetItemId + "&avID=" + assetVersionId + "'>";
    html += "<img style='border: none; height: 110px; width: 110px;' alt='" + itemname + "' id='img_" + divId + "' src='/thumbs/unavailable.jpg' />";
    html += "<br/>";
    html += itemname;
    html += "<br/></a>";
    if (currentSetView == MySetView)
    {
        if (isNewerVersionAvailable)
        {
            html += "<div class='newVersionInfo'>";
            html += "<a class='NewVersionAvailableText'>New Version Available!</a>";
            html += "<div class='NewVersionDropDown'>";
            html += "<span class='NewVersionDropDownItem' onclick=\"window.location='/item.aspx?setItemId=" + assetSetItemId + "&avID=" + assetVersionId + "'\">Preview New Version</span>";
            html += "<span class='NewVersionDropDownItem' onclick=\"GetNewVersion('" + assetSetItemId + "');\">Get New Version</span>";
            html += "</div>";
            html += "</div>";
        }
        html += "<input id='removeButton_" + assetSetItemId + "' type='button' value='Remove' onclick=\"if (confirm('Are you sure you want to remove this item?')) { RemoveSetItem('" + assetSetItemId + "','" + divId + "'); } else { return false; }\" />";
    }
    html += "</div>";
    // Spawn off a thumbnail request
    GetThumbnail(assetVersionId, divId, 0);
    return html;
}
function GetNewVersion(assetSetItemId)
{
    var divId = '#div_setitem_' + assetSetItemId;
    $(divId).html("<img src='/images/spinners/spinner100x100.gif'/>");
    $.get(
        "/Sets/SetHandler.ashx?rqtype=getnewestversion&assetSetItemId=" + assetSetItemId,
        function(data)
        {
            var idName = data.split('\n'); // AssetVersionID NAME -- format
            var newAssetVersionId = idName[0];
            var itemname = idName[1];
            $(divId).html(GenerateAssetSetItemHtml(newAssetVersionId, itemname, assetSetItemId, false));
        });
}
function DeleteSet()
{
    var answer = confirm("Are you sure you want to delete this set?\nThis action cannot be undone.");
    if (answer)
    {
        var setId = currentSetId[currentSetView];
        $.get(
            "/Sets/SetHandler.ashx?rqtype=deleteset&setId=" + currentSetId[currentSetView],
            function(data)
            {
                $('#createSetTab').show();
                PopulateSetAfterDeletionOrUnSubscribing(setId);
            });
    }
}
function UnsubscribeSet()
{
    var answer = confirm("Are you sure you want to unsubscribe from this set?");
    if (answer)
    {
        var setId = currentSetId[currentSetView];
        $.get(
            "/Sets/SetHandler.ashx?rqtype=unsubscribe&setId=" + currentSetId[currentSetView],
            function(data)
            {
                PopulateSetAfterDeletionOrUnSubscribing(setId);
            });

    }
}
function PopulateSetAfterDeletionOrUnSubscribing(setId)
{
    // Visually remove it
    $('#setTabsListli' + setId).hide(1000);
    window.setTimeout(function() { $('#setTabsListli' + setId).remove(); }, 1000);

    // Remove it from our list and choose the next selected tab
    var setIndex = setIdList[currentSetView].indexOf(setId);
    setIdList[currentSetView].splice(setIndex, 1);
    currentPage[currentSetView].splice(setIndex, 1);

    // No sets left in current view?
    if (setIdList[currentSetView].length == 0)
    {
        if (currentSetView == MySetView)
        {
            ToggleViews('HasNoOwnedSetsPanel');
        }
        else if (currentSetView == SubscribedSetView)
        {
            ToggleViews('HasNoSubscribedSetsPanel');
        }
    }
    else
    {
        // Otherwise repopulate the first set in this view
        PopulateSet(setIdList[currentSetView][0]);
    }
}
function ChangeSetView(newSetView)
{
    $('#setTabsList').empty();
    currentSetView = newSetView;

    if (newSetView == GuestSetView)
    {
        // TODO: Should this just be combined with the request for paged sets + some special logic ?
        // Only one set, add it to the list.
        // This gives us the ability to render someone elses sets by adding multiple setids to the query string...
        $('#' + setDescClientID).show();
        $('#' + setNameClientID).show();
        $('#mySetsTab').hide();
        $('#subscribedSetsTab').hide();
        $('#UnsubscribeButton').hide();
        $('#DeleteSetButton').hide();
        // Set the paging
        currentPage[GuestSetView][0] = 0;
        PopulateSet(setIdList[GuestSetView][0]);
        return;
    }

    LoadSets();
    if (newSetView == MySetView)
    {
        if (!IsSuperSafe)
        {
            $('#' + setDescClientID).hide();
            $('#' + setNameClientID).hide();
            $('#' + setDescriptionEditableClientID).show();
            $('#' + setNameEditableClientID).show();
        }
        else
        {
            $('#' + setDescClientID).show();
            $('#' + setNameClientID).show();
            $('#' + setDescriptionEditableClientID).hide();
            $('#' + setNameEditableClientID).hide();
        }
        
        $('#DeleteSetButton').show();
        $('#UnsubscribeButton').hide();
        $('#mySetsTab').attr('src', '/images/sets/mysetstabselected60x195.png');
        $('#subscribedSetsTab').attr('src', '/images/sets/subscribedsetstab60x251.png');

        $('#mySetsTab').unbind('mouseover mouseout');
        $('#subscribedSetsTab').bind('mouseover', function()
        {
            $("#subscribedSetsTab").attr('src', '/images/sets/subscribedsetstabselected60x251.png');
        }).bind('mouseout', function()
        {
            $("#subscribedSetsTab").attr('src', '/images/sets/subscribedsetstab60x251.png');
        });
    }
    else if (newSetView == SubscribedSetView)
    {
        $('#' + setDescClientID).show();
        $('#' + setNameClientID).show();
        $('#' + setDescriptionEditableClientID).hide();
        $('#' + setNameEditableClientID).hide();

        $('#DeleteSetButton').hide();
        $('#UnsubscribeButton').show();
        $('#mySetsTab').attr('src', '/images/sets/mysetstab60x195.png');
        $('#subscribedSetsTab').attr('src', '/images/sets/subscribedsetstabselected60x251.png');
        $('#subscribedSetsTab').unbind('mouseover mouseout');

        $('#mySetsTab').mouseover(function()
        {
            $('#mySetsTab').attr('src', '/images/sets/mysetstabselected60x195.png');
        }).mouseout(function()
        {
            $('#mySetsTab').attr('src', '/images/sets/mysetstab60x195.png');
        });
    }
}

function getParameterByName(name)
{
    name = name.replace(/[\[]/, "\\\[").replace(/[\]]/, "\\\]");
    var regexS = "[\\?&]" + name + "=([^&#]*)";
    var regex = new RegExp(regexS);
    var results = regex.exec(window.location.href.toLowerCase());
    if (results == null)
        return "";
    else
        return results[1];
}

function UpdateDescription()
{
    $('#descriptionUpdatedImage').hide();
    var desc = $('#SetDescriptionEditable').val();
    $.ajax({
        url: "/Sets/SetHandler.ashx?rqtype=updatedescription&setId=" + currentSetId[currentSetView] + "&desc=" + desc,
        data: {},
        complete: function(xmlHttp)
        {
            if (xmlHttp.status != 200)
            {
                $('#descriptionUpdatedImage').attr('src', '/images/cross.png');
                $('#descriptionUpdatedImage').attr('alt', 'There was a problem with this description.');
            }
            else
            {
                $('#descriptionUpdatedImage').attr('src', '/images/accept.png');
            }
            $('#descriptionUpdatedImage').show();
        }
    });
}


function UpdateName()
{
    $('#nameUpdatedImage').hide();

    var setId = currentSetId[currentSetView];
    var name = $('#SetNameEditable').val();
    $.ajax({
        url: "/Sets/SetHandler.ashx?rqtype=updatename&setId=" + setId + "&name=" + name,
        data: {},
        complete: function(xmlHttp)
        {
            if (xmlHttp.status != 200)
            {
                $('#nameUpdatedImage').attr('src', '/images/cross.png');
                $('#nameUpdatedImage').attr('alt', 'There was a problem with this name.');
            }
            else
            {
                $('#nameUpdatedImage').attr('src', '/images/accept.png');
                $('#setTab_' + setId).html(ShortenSetName(name));
            }
            $('#nameUpdatedImage').show();
        }
    });
}
