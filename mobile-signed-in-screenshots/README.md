# Signed-in m.roblox.com screenshots and text sources

Copied byte-exact (December 4, 2026); nothing here is edited.

| File | Source | Date | Shows |
| --- | --- | --- | --- |
| `devforum-11803-home-20150113.png` | https://devforum.roblox.com/t/eta-on-new-theme-for-roblox-mobile-on-iphone/11803 post #6 (upload `aee387ddb43b2d7ca859d11b63130f4e5298fc16.png`) | January 13, 2015 (in window 2015) | Signed-in Home in desktop Chrome at m.roblox.com: hamburger, centred logo, friend-requests icon with white badge "2246", faded inbox icon; avatar strip with BC overlay (name and balances scribbled out); "My status:"; blue "Update Status"; inset list Catalog, Groups, Friends, People, Inventory (no Friend Requests row). |
| `devforum-14441-send-message-20150416.png` | https://devforum.roblox.com/t/mobile-random-spaces-and-newline-in-pm-textfield/14441 post #1 (upload `4074972daa8a969877d1d956fd91be43608746ab.png`) | April 16, 2015 (newer donor, after the February 2015 redesign) | Android Chrome at m.roblox.com/messages/sendr…, scrolled: recipient strip (avatar with OBC overlay, "View Profile" in black), "Subject:", "Message:", blue "Send" beside grey "Cancel". |
| `help-general-info-ios-20151006.source.html` | https://web.archive.org/web/20151006072950/https://en.help.roblox.com/hc/en-us/articles/203313560-General-Info-iOS- | captured October 6, 2015 (newer donor) | ROBLOX help "General Info (iOS)": the app's sections; inventory "pull-down menu" and "Wear this" slide bar; messages "Reply", "Send", "Report this message". |
| `pastebin-UJ094aY9-inbox-reader-20140709.source.php` | https://pastebin.com/raw/UJ094aY9, announced in https://devforum.roblox.com/t/4995/38 | July 9, 2014 (in window 2014) | triston220's PHP script that logs in at https://m.roblox.com/Login and reads the signed-in inbox: pages `http://m.roblox.com/messages-page?startRow=N` by 15 ("Roblox shows 15 messages per page"), finds unread rows as `li` with class exactly `unread-message` linking to `/messages/<id>`, then reads `http://m.roblox.com/messages/<id>`: sender from an `h3` containing "From: ", subject from the `h3` with class exactly `no-margin`, text from the document's second `p`. Credentials in it are placeholders. |
| `desktop-item-151314918-20140623185946.source.html` | https://web.archive.org/web/20140623185946id_/http://www.roblox.com/Raeglyns-Winged-Blindfold-of-Justice-item?id=151314918 | June 23, 2014 (desktop donor) | The desktop item page's `Roblox.ItemPurchase.strings`: "Buy Item", "Would you like to {0} {5}the {1} {2} from {3} for {4}?", "Your balance after this transaction will be {0}", "Buy Now", "Cancel", `insufficientFundsTitle` "Insufficient Funds", `insufficientFundsText` "You need {0} more to purchase this item.", "Trade Currency", "or". |

Text-only sources (not copied):

- RoMessenger, https://github.com/robinm8/RoMessenger, commit 74f47740f8 (September 28, 2014):
  posts to `http://m.roblox.com/Messages/SendMessage/<userId>` with `#Subject`, `#Body` and the
  submit `input[value='Send']`; validation errors in `span.field-validation-error`; flood text
  "You have reached your send limit.  Please wait a few moments to re-send.".
- matthewdean/roblox-web-apis `sitemap.txt`, commit 0f8e7c3 (February 13, 2014): m.roblox.com
  routes including `/Messages/SendMessage/{id}`, `/Report-Message/`, `/Account/SetStatus`,
  `/Inventory/ListInventory`, `/My-Groups/`, and the scripts `PurchaseConfirmationModal.js`,
  `RemoveFriendModal.js`.
- Stack Overflow question 24940965 (July 24, 2014 18:06 UTC,
  https://stackoverflow.com/questions/24940965/using-jquery-post-method-to-send-form): the author
  says m.roblox.com/Catalog/VerifyTransfer needs an account and pastes its form, posting to
  `/Catalog/ProcessTransfer`, with `<input type="submit" value="Buy Now" data-theme="d">` inside
  `<div class="ui-block-a">`.
- Stack Overflow question 27328676 (December 6, 2014,
  https://stackoverflow.com/questions/27328676/getting-a-a-value-from-a-element-on-a-page-from-a-url-and-using-it):
  PHP opening `http://m.roblox.com/messages/sendmessage?id=…` signed in and reading
  `__RequestVerificationToken`; names the fields `RecipientId`, `Subject`, `Body`.
