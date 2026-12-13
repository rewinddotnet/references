# Password reset and two-step verification: 2014 theme search log (window April 1 – June 30, 2014)

Searched November 5, 2026. CDX template:
`http://web.archive.org/cdx/search/cdx?url=<url>&matchType=prefix&from=20140101&to=20140630&collapse=urlkey`.
Login and sign-up are preserved in `2014F/` (June 11 and 13, 2014).

## Reset password: no in-window source

- `roblox.com/login/resetpassword`: ResetPasswordRequest.aspx 20140102234332, 302;
  ResetPassword.aspx?Ticket=... 20140401120819, 302.
- `roblox.com/login/resetpasswordrequest.aspx`: 504 from CDX on the first try; covered by the query above.
- `roblox.com/login/forgotpassword`, `roblox.com/login/forgotusername`, `roblox.com/forgot`,
  `roblox.com/resetpassword`: no captures.
- `roblox.com/login/`: 1,497 of the first 1,500 rows are Login/Default.aspx 302s; the others are
  antidote.ashx (302) and a mistyped ChangePassword.aspx. (404).
- `roblox.com/login/iframelogin.aspx`: many 200s (April 22 – June 22, 2014), the signed-out
  login iframe, already represented by `2014F/`.
- YouTube (uploads 20140301–20140715): "roblox forgot password", "roblox reset password email 2014":
  account-stealing and story videos only, none showing the reset page.

November 14, 2026, widened past the window (`from=20120101&to=20161231`, prefix
`roblox.com/Login/ResetPassword`):

- `ResetPasswordRequest.aspx?nl=true` 20140724095345, 200: the nearest request page, saved in
  `2014L-reset-request/` (manifest.json#2014L-reset-request). Its form is the February 28, 2015
  form element for element; the 2014 theme now cites it as its donor.
- `ResetPassword.aspx?Ticket=…` (the emailed link): only the April 1, 2014 302 above, in any
  year. No body of the emailed-link page, its expired or used-ticket states, or the request's
  submitted messages survives there; `roblox.com/login/resetpassword.aspx` (exact, 2010-2017)
  returns the same single 302.
- `ResetPasswordByUsername` 20160812, 302 and `login/resetpasswordrequest/success` 20160812, 200:
  August 2016's rebuilt flow, a later page generation; not used.
- `web.roblox.com/Login/ResetPassword` (prefix, 2014-2016): Wayback answered "Temporarily
  Offline"; not evidence of absence.
- Common Crawl CC-MAIN-2014-23, 2014-35, 2014-49, 2014-52, 2015-06, 2015-11, 2015-14 indexes,
  `www.roblox.com/Login/ResetPassword*`: every index answered 504; not evidence of absence.

The reset email itself (subject, wording, link form and expiry) is in no capture or recording
found; Rewind's email and its link's expiry are its own.

## Two-step verification: no source

- `roblox.com/login/twostep` (prefix): no captures in the range. No 2014 recording found.
- The June 20, 2014 My Account captures (`../frame/2014-june/account.source.html`,
  `../settings/2014M/account.source.html`) contain no "two-step", "2-step" or "twostep" text
  (grep, November 5, 2026), so no 2014 settings control leads to such a page. That the feature
  did not exist yet is a hypothesis, not a finding.
