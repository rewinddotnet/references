# June 20, 2014 Change Email opener

The cached account page has `data-userabove13="false"` and a `verifiedEmail` marker. The email section directs this viewer's parent to Customer Service to update or add a parent email. The section has no Change Email opener. The page still loads the Add Email controller and includes its dialog resources. [Account HTML](account.source.html) · [Add Email controller](AddEmail.source.js)

Change Email opener visibility for other June account states is `unverified`. Rewind retains the opener.
