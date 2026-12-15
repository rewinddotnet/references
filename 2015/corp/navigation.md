# Corporate and blog navigation in February 2015

## Which menu was visible?

The [February 23 Parents page](../site-pages/pages/captures/parents.html#L124-L164) includes two menus. The presence of both lists in the HTML does not establish that both were visible. Its [settings and script URLs](../site-pages/pages/captures/parents.html#L449-L457) specify Voolium 1.0.3.1 and a 2,800 pixel breakpoint. [Events & Tours, February 28](captures/events-tours-2015-02-28.html#L628-L636) and [the February 28 blog](../site-pages/pages/captures/blog.html#L511-L514) have the same breakpoint.

All fifteen February corporate documents in [the corporate captures](captures/) and [the site pages](../site-pages/pages/captures/) specify this breakpoint, an 80 percent home header and the same Voolium script version. The [March 10 blog script](../blog/scripts/jquery.functions.min-2015-03-10.js) is a **same-version donor**. Its `breakPoint` method adds the `breakpoint` class when the viewport is strictly narrower than the configured width, including typical desktop widths. The February corporate script response itself is unverified.

- The [parent stylesheet](../site-pages/pages/styles/about-import-style.css#L1722-L1740) hides the wide menu and shows the compact control in this state.
- The [corporate override](../site-pages/pages/styles/about-style.css#L128-L156) positions the control at the left. It overrides the parent theme's 280 pixel drawer with a 200 pixel drawer and shifts the page to the right by the same amount.
- In the script's `toggleMenu`, a parent link with a submenu expands its list. The [Press list](../site-pages/pages/captures/parents.html#L128-L143) has a separate Recent News link to the Press landing page. Opening Press must leave the other links reachable.

## Header and video sizes

The [corporate home page, February 26](../site-pages/pages/captures/about.html#L480-L483) specifies 80 percent. The [blog home page](../site-pages/pages/captures/blog.html#L511-L514) specifies 20 percent. The donor's `windowHeader` applies these to eligible home headers only. It measures the bar and content, uses the remaining height for the hero and falls back to natural height when the content does not fit.

The script's `fluidVideos` wraps YouTube frames under the page in a `fluid-video` span outside the Revolution Slider. The [February 24 Bagpakk CSS](../site-pages/pages/styles/about-bagpakk-wordpress-min.css) reserves 56.25 percent of the containing width for height, giving a 16 by 9 picture. The script's `additionalHacks` removes the parent paragraph's top margin. The iframe's original width and height attributes alone do not describe its displayed size.

## Tabs

[Parents](../site-pages/pages/captures/parents.html#L214) has five panels. [Events & Tours](captures/events-tours-2015-02-28.html#L213) has three. Both pages request Visual Composer 4.1.2 and jQuery UI Tabs 1.10.4. The [February 24 plugin CSS](../site-pages/pages/styles/about-js-composer-front.css#L2154-L2163) distinguishes the active tab and hides inactive panels. An unscripted capture starts with all panels marked hidden.

Native buttons, popovers, keyboard focus handling, small-screen tap spacing, lazy loading of inactive videos and a script-free tab fallback are Rewind adaptations. The linked pages document the original controls and content. They do not establish those modern implementation choices or current third-party video availability.
