# June 20, 2014 Change Email opener

The cached account page has `data-userabove13="false"` and a `verifiedEmail` marker. The email section directs this viewer's parent to Customer Service to update or add a parent email. The section has no Change Email opener. The page still loads the Add Email controller and includes its dialog resources. [Account HTML](account.html) · [Add Email controller](AddEmail.js)

The [confirmation controller](GenericConfirmation.js) is used for Change Email. The [generic modal](GenericModal.js) handles the Verify Email response. These scripts establish dialog behavior when invoked. Opener visibility for other June account states is `unverified`.

The [May 14 single-page account](../../../2013/settings/username-videos/username-change-02-44s.png) and [July 30 account](../july/account-verified-change-email-20140730-139.5s.png) show other viewer states. Neither establishes opener visibility on the June 20 page.
