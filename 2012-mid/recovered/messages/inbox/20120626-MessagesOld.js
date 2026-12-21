
var currentView = "Inbox";      // The current message view
var msgsPerPage = 20;           // The number of messages shown per page
var sortBy = "[Created] DESC";  // The parameter by which to sort the messages


$(function () {
    $("#Tabs").tabs();
    if (window.location.href.indexOf("#") == -1)
        changeTab('Inbox');
    else {
        currentView = window.location.href.substring(window.location.href.indexOf("#") + 1);
        changeTab(currentView);
    }
    if ($.browser.msie) {
        $("#notificationNumBox").removeClass("notificationBox");
        $("#notificationNumBox").addClass("notificationBoxIE");
    }
});


// Change style of tab header to reflect new view, and load messages in new view
function changeTab(newTab) {
    // Change to new tab view
    $(".MessagesTabs").removeClass("StandardTabGrayActive");
    $(".MessagesTabs").addClass("StandardTabGray");
    $(".Tab").attr("style", "display: none");
    $('#' + newTab + 'TabHeader').addClass("StandardTabGrayActive");
    $('#' + newTab + 'Tab').attr("style", "width: 700px");
    currentView = newTab;
    var pagenum = 1;
    sortBy = "[Created] DESC";
    window.location.href = "/My/Messages.aspx#" + newTab;

    // Clear out messages from previous view
    $('#Processing').attr("style", "text-align: center; vertical-align: middle");
    if (document.getElementById("MessageTable") != null)
        document.getElementById("Messages").removeChild(document.getElementById("MessageTable"));
    document.getElementById("EmptyInbox").style.display = "none";
    document.getElementById("pager").innerHTML = "";
    document.getElementById("pager").style.display = "none";
    document.getElementById("selectAll").checked = false;

    // Fetch messages
    if (newTab == "Notifications") {
        $.ajax({
            url: "MessagesHandler.ashx?page=" + pagenum + "&msgsPerPage=" + msgsPerPage + "&sort=" + sortBy + "&type=GetNotifications",
            cache: false,
            dataType: "json",
            success: function (msgs) {
                if (currentView == "Notifications")
                    showNotifications(msgs, pagenum);
            }
        });
    }
    else {
        $.ajax({
            url: "MessagesHandler.ashx?page=" + pagenum + "&msgsPerPage=" + msgsPerPage + "&sort=" + sortBy + "&type=Get" + newTab,
            cache: false,
            dataType: "json",
            success: function (msgs) {
                if ((currentView == newTab) && (document.getElementById('Messages').getElementsByTagName('tr').length == 2))
                    showMessages(newTab, msgs, pagenum);
            }
        });
    }
}


// Populate messages
function showMessages(tab, msgs, pagenum) {
    // Copy table to be filled
    var table = document.getElementById("tableTemplate");
    var newTable = table.cloneNode(true);
    newTable.id = "MessageTable";

    // If there are no messages, let the user know
    if (msgs.Messages[0] == null) {
        document.getElementById("tableHeader").style.display = "none";
        document.getElementById("messageButton").style.display = "none";
        document.getElementById('Processing').style.display = "none";
        document.getElementById("EmptyInbox").innerHTML = "You have no messages in your " + tab + ".";
        document.getElementById("EmptyInbox").style.display = "block";
    }

    else {
        for (i = 0; i < pagenum * msgsPerPage; i++) {
            // Get message information
            if (msgs.Messages[i] == null)
                break;
            var from = msgs.Messages[i][0];
            var subject = msgs.Messages[i][1];
            if (subject == "")
                subject = "[none]";
            var date = msgs.Messages[i][2];
            var id = msgs.Messages[i][3];
            var authorid = msgs.Messages[i][4];
            var unread = msgs.Messages[i][5];
            var tooltip = "Visit " + from + "'s Profile";
            if (from == "ROBLOX [System Message]") {
                var rowClass = "SystemAlertMessage";
                if (unread == "true")
                    var rowClass = "SystemAlertMessage_Unread";
                tooltip = from;
            }
            else {
                var rowClass = "InboxRow";
                if (unread == "true")
                    var rowClass = "InboxRow_Unread";
            }

            // Create new row in table
            var newRow = document.getElementById("trTemplate").cloneNode(true);
            newRow.id = id;
            newRow.style.display = "";
            newRow.className = rowClass;
            var cols = newRow.getElementsByTagName("td");
            var checkbox = cols[0].getElementsByTagName("input")[0];
            checkbox.className += tab;
            var authorcol = cols[1].getElementsByTagName("a")[0];
            if (from == "ROBLOX [System Message]")
                authorcol.href = "#";
            else
                authorcol.href = "../User.aspx?ID=" + authorid;
            authorcol.title = tooltip;
            var subjectcol = cols[2].getElementsByTagName("a")[0];
            subjectcol.href = "PrivateMessage.aspx?MessageID=" + id + "&from=" + tab;
            var datecol = cols[3].getElementsByTagName("a")[0];
            if (typeof (document.getElementById('trTemplate').text) != 'undefined') {
                authorcol.text = from;
                subjectcol.text = subject;
                datecol.text = date;
            }
            else if (typeof (document.getElementById('trTemplate').textContent) != 'undefined') {
                authorcol.textContent = from;
                subjectcol.textContent = subject;
                datecol.textContent = date;
            }
            else if (typeof (document.getElementById('trTemplate').innerText) != 'undefined') {
                authorcol.innerText = from;
                subjectcol.innerText = subject;
                datecol.innerText = date;
            }
            if (sortBy.indexOf("DESC") == -1)
                document.getElementById("SortArrow").src = "/images/Buttons/CollapseButton.jpg";
            else
                document.getElementById("SortArrow").src = "/images/Buttons/ExpandButton.jpg";

            newTable.getElementsByTagName('tbody')[0].appendChild(newRow);
        }
        document.getElementById('Messages').appendChild(newTable);

        // Update button text and populate pager if necessary
        var beginPages = 1;
        var tooManyMsgsRight = false;
        var tooManyMsgsLeft = false;
        if (tab == "Inbox") {
            document.getElementById('messageButton').innerHTML = "Archive";
            if (msgs.numUnarchived > msgsPerPage) {
                var endPages = Math.ceil(msgs.numUnarchived / msgsPerPage);
                if (endPages > Math.ceil(pagenum / 10) * 10) {
                    endPages = Math.ceil(pagenum / 10) * 10;
                    tooManyMsgsRight = true;
                }
                if ((Math.ceil((pagenum - 10) / 10) * 10) > 0) {
                    if (beginPages < Math.ceil((pagenum - 10) / 10) * 10) {
                        beginPages = Math.ceil((pagenum - 10) / 10) * 10 + 1;
                        tooManyMsgsLeft = true;
                    }
                }
            }
        }
        else {
            document.getElementById('messageButton').innerHTML = "Move To Inbox";
            if (msgs.numArchived > msgsPerPage) {
                var endPages = Math.ceil(msgs.numArchived / msgsPerPage);
                if (endPages > Math.ceil(pagenum / 10) * 10) {
                    endPages = Math.ceil(pagenum / 10) * 10;
                    tooManyMsgsRight = true;
                }
                if ((Math.ceil((pagenum - 10) / 10) * 10) > 0) {
                    if (beginPages < Math.ceil((pagenum - 10) / 10) * 10) {
                        beginPages = Math.ceil((pagenum - 10) / 10) * 10 + 1;
                        tooManyMsgsLeft = true;
                    }
                }
            }
        }
        if (tooManyMsgsLeft)
            document.getElementById("pager").innerHTML += '<a onclick="changePage(' + (beginPages - 1) + ')" style="padding: 1px 1px 1px 1px; cursor: pointer">...</a>';
        for (j = beginPages; j <= endPages; j++) {
            if (j == pagenum)
                document.getElementById("pager").innerHTML += '<span style="padding: 1px 1px 1px 1px">' + j + '</span>';
            else
                document.getElementById("pager").innerHTML += '<a onclick="changePage(' + j + ')" style="padding: 1px 1px 1px 1px; cursor: pointer">' + j + '</a>';
        }
        if (tooManyMsgsRight)
            document.getElementById("pager").innerHTML += '<a onclick="changePage(' + (endPages + 1) + ')" style="padding: 1px 1px 1px 1px; cursor: pointer">...</a>';
        document.getElementById("pager").style.display = "";

        // Update header and button to reflect new view
        document.getElementById('messageButton').style.display = "";
        document.getElementById('tableHeader').style.display = "";
        document.getElementById('DateCol').style.display = "";
        document.getElementById('SentCol').style.display = "none";
        document.getElementById('ExpiresCol').style.display = "none";
        document.getElementById('Processing').style.display = "none";
    }
}


// Change whether or not the body of a notification is being shown.
function toggleNotification(id) {
    var el = $(id)[0];
    if (typeof el != undefined) {
        if (el.style.display == 'none') {
            $(id).show();
        }
        else {
            $(id).hide();
        }
    }
};


// Populate notifications
function showNotifications(msgs, pagenum) {
    // Copy table to be filled
    var table = document.getElementById("tableTemplate");
    var newTable = table.cloneNode(true);
    newTable.id = "MessageTable";

    // If there are no notifications, let the user know
    if (msgs.Messages[0] == null) {
        document.getElementById("tableHeader").style.display = "none";
        document.getElementById("messageButton").style.display = "none";
        document.getElementById('Processing').style.display = "none";
        document.getElementById("EmptyInbox").innerHTML = "There are no notifications available at this time.";
        document.getElementById("EmptyInbox").style.display = "block";
    }

    else {
        for (i = 0; i < pagenum * msgsPerPage; i++) {
            // Get message information
            if (msgs.Messages[i] == null)
                break;
            var from = msgs.Messages[i][0];
            var subject = msgs.Messages[i][1];
            var created = msgs.Messages[i][2];
            var expires = msgs.Messages[i][3];
            var id = msgs.Messages[i][4];
            var authorid = msgs.Messages[i][5];
            var message = msgs.Messages[i][6];
            if (from == "ROBLOX [System Message]")
                var rowClass = "SystemAlertMessage";
            else
                var rowClass = "InboxRow";

            // Create new row in table
            var newRow = document.getElementById("trTemplate").cloneNode(true);
            newRow.id = id;
            newRow.style.display = "";
            newRow.className = rowClass;
            var cols = newRow.getElementsByTagName("td");
            var checkbox = cols[0].getElementsByTagName("input")[0];
            checkbox.className += "Notifications";
            var authorcol = cols[1].getElementsByTagName("a")[0];
            authorcol.href = "../User.aspx?ID=" + authorid;
            cols[2].style.width = "150px";
            var subjectcol = cols[2].getElementsByTagName("a")[0];
            subjectcol.href = "javascript:toggleNotification('#FullMessage" + id + "');";
            cols[3].style.width = "100px";
            var datecol = cols[3].getElementsByTagName("a")[0];
            cols[4].style.display = "";
            var expirescol = cols[4].getElementsByTagName("a")[0];
            if (typeof (document.getElementById('trTemplate').text) != 'undefined') {
                authorcol.text = from;
                subjectcol.text = subject;
                datecol.text = created;
                expirescol.text = expires;
            }
            else if (typeof (document.getElementById('trTemplate').textContent) != 'undefined') {
                authorcol.textContent = from;
                subjectcol.textContent = subject;
                datecol.textContent = created;
                expirescol.textContent = expires;
            }
            else if (typeof (document.getElementById('trTemplate').innerText) != 'undefined') {
                authorcol.innerText = from;
                subjectcol.innerText = subject;
                datecol.innerText = created;
                expirescol.innerText = expires;
            }
            var newNotification = document.getElementById("notificationBodyTemplate").cloneNode(true);
            newNotification.id = "FullMessage" + id;
            newNotification.getElementsByTagName("div")[0].innerHTML = message;
            newTable.getElementsByTagName('tbody')[0].appendChild(newRow);
            newTable.getElementsByTagName('tbody')[0].appendChild(newNotification);
        }
        document.getElementById('Messages').appendChild(newTable);
        document.getElementById("tableHeader").style.display = "";
    }

    // Update header and button text to reflect new view
    document.getElementById('messageButton').style.display = "none";
    document.getElementById('DateCol').style.display = "none";
    document.getElementById('SentCol').style.display = "";
    document.getElementById('ExpiresCol').style.display = "";
    document.getElementById('Processing').style.display = "none";
}


// Select proper checkboxes when "selectAll" box is clicked
function selectAllCheckboxesFn() {
    var checked = document.getElementById('selectAll').checked;
    if (currentView == "Inbox")
        var checkboxes = $('.checkboxInbox');
    else
        var checkboxes = $('.checkboxArchive');
    for (var i = 0; i < checkboxes.length; i++) {
        checkboxes[i].checked = checked;
    }
}


// Archive or unarchive selected messages
function moveArchiveInbox() {
    // Determine appropriate action to take
    if (currentView == "Inbox") {
        var checkboxes = $('.checkboxInbox');
        var type = "ArchiveButton";
    }
    else {
        var checkboxes = $('.checkboxArchive');
        var type = "UnarchiveButton";
    }

    // Gather IDs of selected messages
    var selected = new Array();
    var j = 0;
    for (var i = 0; i < checkboxes.length; i++) {
        if (checkboxes[i].checked) {
            selected[j] = checkboxes[i].parentNode.parentNode.id;
            j++;
        }
    }

    if (selected.length > 0) {
        // Archive/unarchive messages and update view to reflect changes
        var ids = selected.toString();
        var pagenum = 1;

        // Clear out messages from previous view
        $('#Processing').attr("style", "text-align: center; vertical-align: middle");
        if (document.getElementById("MessageTable") != null)
            document.getElementById("Messages").removeChild(document.getElementById("MessageTable"));
        document.getElementById("EmptyInbox").style.display = "none";
        document.getElementById("pager").innerHTML = "";
        document.getElementById("pager").style.display = "none";
        document.getElementById("selectAll").checked = false;

        // Fetch messages
        $.ajax({
            url: "MessagesHandler.ashx?page=" + pagenum + "&msgsPerPage=" + msgsPerPage + "&selected=" + selected + "&sort=" + sortBy + "&type=" + type,
            cache: false,
            dataType: "json",
            success: function (msgs) {
                showMessages(currentView, msgs, pagenum);
            }
        });
    }
}


// Change the currently viewed page of messages
function changePage(newPage) {
    // Clear out messages from previous view
    $('#Processing').attr("style", "text-align: center; vertical-align: middle");
    if (document.getElementById("MessageTable") != null)
        document.getElementById("Messages").removeChild(document.getElementById("MessageTable"));
    document.getElementById("EmptyInbox").style.display = "none";
    document.getElementById("pager").innerHTML = "";
    document.getElementById("pager").style.display = "none";
    document.getElementById("selectAll").checked = false;

    // Fetch messages
    $.ajax({
        url: "MessagesHandler.ashx?page=" + newPage + "&msgsPerPage=" + msgsPerPage + "&sort=" + sortBy + "&type=Get" + currentView,
        cache: false,
        dataType: "json",
        success: function (msgs) {
            showMessages(currentView, msgs, newPage);
        }
    });
}

// Sort messages when the header is clicked
function sortMessages(sort) {
    if (sortBy.indexOf("DESC") == -1)
        sortBy = sort + " DESC";
    else
        sortBy = sort;

    // Clear out messages from previous view
    $('#Processing').attr("style", "text-align: center; vertical-align: middle");
    if (document.getElementById("MessageTable") != null)
        document.getElementById("Messages").removeChild(document.getElementById("MessageTable"));
    document.getElementById("EmptyInbox").style.display = "none";
    document.getElementById("pager").innerHTML = "";
    document.getElementById("pager").style.display = "none";
    document.getElementById("selectAll").checked = false;

    // Fetch messages
    $.ajax({
        url: "MessagesHandler.ashx?page=" + 1 + "&msgsPerPage=" + msgsPerPage + "&sort=" + sortBy + "&type=Get" + currentView,
        cache: false,
        dataType: "json",
        success: function (msgs) {
            showMessages(currentView, msgs, 1);
        }
    });
}