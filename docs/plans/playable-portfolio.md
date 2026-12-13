# Azrin Amran’s playable portfolio

Updated 13 December 2026. Azrin confirmed two priorities. Give software and game development equal weight, and show the work immediately. The kampung tour is optional.

## Phase 7.5 proposal — Kampung at dusk

Phases 7.5A through 7.5F are implemented in the local 22-project build. Release is pending. Keep software and game development equally visible. A hiring manager should be able to see a shipped app, play a game or open the résumé without entering the tour.

### Findings before Phase 7.5A

At 1440 × 900 in Edge, the Genius storyboard showed the menu twice and labelled the island screenshot “Quiz”. The synced gallery takes precedence in [portfolio.ts](../../src/data/portfolio.ts), while the hero assigns captions by position. At 390 × 844, the project list occupied 6,259 CSS pixels, over seven screens. Experience started 7,226 pixels down. The sticky links are useful, but a visitor scrolling naturally sees a long sequence of similar rows. On the freelance page, the illustrated sun sits under the WhatsApp link at desktop width.

### 1. First screen and inline demo (7.5A)

[PlayableHero](../../src/components/PlayableHero.tsx) shows Genius on desktop and TalentLink on smaller screens. Edit `GENIUS_SCENES` in [overrides.ts](../../src/data/overrides.ts) to change a scene label, caption or screenshot. The Genius case study uses this same curated gallery. Other projects still prefer synced screenshots. [The horizon illustration](../../src/components/YardHorizon.tsx) shares [theme and motion styles](../../src/components/playableHero.css) across the portfolio and freelance pages.

Local Edge checks covered the Games and Backend layouts from 320 to 1440 px, the 1080 px launch threshold, both themes, reduced motion, scene selection, a blocked screenshot and the shared Genius page. The game frame stayed mounted through a theme switch and resize. Exit restored focus to Play here. Physical phone testing and a fresh upstream media sync remain open.

### 2. Interactive featured projects (7.5B)

| Selection | First interaction | Evidence to keep visible |
| --- | --- | --- |
| Games | Choose a scene or launch Genius inline. Offer Monster Rush as a direct play option on supported phones. | The island and a real Malay revision question. Keep the desktop requirement beside Genius. |
| Apps | Select a role, application status or interview to jump to that moment in the existing TalentLink video. Highlight the current chapter. | Azrin built the Flutter app released as Student LMS. The walkthrough uses fictional data. |
| Backend | Offer **Run simulation** beside the walkthrough. Jump to the existing [event replay](../../src/components/BackendPlayground.tsx) and let the visitor trigger a duplicate delivery. | Show two deliveries, one recorded event and one unlock. Keep the simulation label, reset and manual API requests separate. |

Use one active demo session. Confirm before replacing a running game. Preserve the selected project when the visitor returns. No autoplay, sound on hover or automatic project rotation.

In the local build, Games offers Monster Rush below 1080 px when the synced project supports mobile web play. Genius remains available as a screenshot walkthrough there. Both games use the same [session controls](../../src/hooks/useDemoSession.ts). Edit chapter start and end times in seconds in `FEATURED_STORIES` in [overrides.ts](../../src/data/overrides.ts). The homepage and case study share those times.

Edge checks covered all three selections at 320, 390, 768, 1079, 1080 and 1440 px. Keyboard checks covered the five chapter jumps and replay. Touch emulation opened Monster Rush and reached the speed selector. Exiting both players restored focus. Resetting the replay preserved a draft in the manual API playground. Physical touch and audio checks remain open.

### 3. Selected work and archive (7.5C)

[PlayableCatalogue](../../src/components/PlayableCatalogue.tsx) uses one project list for both layouts. Edit `SELECTED_WORK` in [overrides.ts](../../src/data/overrides.ts) to change the four picks. Move `hopboard` to the first position to give it the large image. The archive order stays independent. The count follows the synced data.

Open `/#projects` for the selection or `/?archive=all#projects` for the full list in the candidate. In development add `view=playable` to the query. Filtering opens the archive. Selecting an image opens its case study. The player sits above the results so filtering keeps the same frame mounted. Close or Back returns to the study trigger. Exiting a game that the current filter hides returns focus to Projects.

Local Edge checks covered 22 direct study links, 12 games and labs, 10 software projects and switching filters during Monster Rush. At 390 × 844 the selection occupied 1,168 CSS pixels, down from 6,259 for the previous default list. Experience began within three screens. The mobile checks used emulation.

### 4. Case studies and backend replay (7.5D)

[ProjectModal](../../src/components/ProjectModal.tsx) pairs inline launch and external links above the media. Edit `SCREENSHOT_LABELS` in [overrides.ts](../../src/data/overrides.ts) by image filename. For example, `hopboard-shot-2.webp` labels the cross-device copy example. Keep Genius labels in `GENIUS_SCENES`. Check the images after a media sync that replaces files under existing names.

At `/#replay`, choose **Try an unknown checkout**. The [simulator](../../src/data/backend-playground.ts) returns 404 and records nothing. Correct the checkout ID and resend the confirmation. The [replay](../../src/components/BackendPlayground.tsx) shows three deliveries and one saved event. Open **Inspect requests and responses** to compare the rejected, accepted and duplicate results. The normal path takes two deliveries.

Local Edge checks covered keyboard selection, Engineering focus and Escape on Genius (320 px), Hopboard (390 px) and MathRacing (1440 px). Both replay paths passed at 390 px. Mobile widths used desktop emulation.

### 5. Experience, contact and freelance layout (7.5E)

Selected work leads to the replay, then Experience and Contact. Edit `roleWork` in [PlayableBackground](../../src/components/PlayableBackground.tsx) to change a role’s public example or private contract reference. The footer and [freelance page](../../src/components/PlayableHire.tsx) share the moonlit version of [YardHorizon](../../src/components/YardHorizon.tsx).

In Edge at 390 × 844, Experience started 3.43 screens down on the unfiltered homepage, within the four-screen target. Escape returned focus to each of the three timeline links. The freelance actions cleared the artwork at 320, 390, 768, 1080 and 1440 px. The estimate retained a draft note and USD selection through audience and theme changes. These checks used desktop Edge with emulated viewport sizes.

### 6. Motion and acceptance checks (7.5F)

*(Updated 14 December 2026 via [2d-portfolio-polish.md](2d-portfolio-polish.md): mobile Hero `Games` now opens cleanly on `Monster Rush` with an explicit switch to `Genius UPKK Adventure`, the catalogue adds `?demos=instant` (**Plays on phones**), `Graduation Flower Card` carries `mobileOk: true` based on sandboxed desktop and emulated-phone verification while physical-phone verification remains pending, `YardHorizon` supports 3 sky moods and synced house lights, and `Backend lab` includes **Pulau Akidah** unlock/rejection/duplicate visual states plus an opt-in muted-by-default Web Audio toggle.)*

The final visual pass caught a cropped video in landscape. After the fix, the TalentLink video at 740 × 360, Genius gallery at 568 × 320 and subscription walkthrough at 844 × 390 each cleared the sticky title and dialog bottom in Edge. The redesigned pages use amber controls in dark mode and teal in light mode. Classic keeps its original theme.

Both headers use [useSectionNav](../../src/hooks/useSectionNav.ts) to mark the current section from the visible page without changing the URL. In [LiveProjectDemo](../../src/components/LiveProjectDemo.tsx), leaving fullscreen restores focus to the Fullscreen button. The subscription case study starts the first simulated delivery and focuses the resend button.

The candidate build passed. Edge checks covered both themes at the seven widths below, both freelance audiences, both Classic entry points, keyboard focus, reduced motion and touch emulation. Initial requests included posters but no game frames, Unity builds or 3D models. Screenshot and video retries worked after unblocking the files. A blocked game frame left the reload and new-tab actions available.

In fullscreen, a test player completed the first Genius island task and a five-question Akidah round. After exiting, focus returned to Play here. Switching to TalentLink and then Backend worked, and resending the event left one record. Monster Rush launched and exited with emulated touch. Physical phone, sound and first-time visitor checks remain open.

Use CSS and SVG with the existing React state. Start with 120–160 ms for press feedback, 180–240 ms for selection changes, 240–320 ms for the player opening and about 600 ms for the landscape. Animate opacity and transforms. Keep focus indicators immediate. Reduced motion should show the final state instantly, including the replay result. Never delay content until a scroll animation runs.

- Run `npm run typecheck`, `npm run build:candidate` and `npm run preview:candidate`. Check both themes at 320, 390, 768, 1079, 1080, 1366 and 1440 px. Test keyboard, touch, reduced motion, failed media and blocked frames. Check the initial network log for game builds and 3D assets. Neither should load.
- Complete a Genius round, exit fullscreen, switch to TalentLink and replay the duplicate event. Test Monster Rush on a physical phone, including sound and exit. Verify that all current project links, Classic and both freelance audiences still work.
- Ask first-time visitors to name both roles within 10 seconds and find the shipped app, Azrin’s contribution and résumé within 30 seconds. These are proposed targets. Record where people hesitate.

Keep the 3D tour optional and development-only pending asset approval. Reuse the public SVG for the redesign. No deployment is part of this plan.

## Phase 7 launch preparation

The default `build` script now uses candidate mode, so the next push to `main` releases the redesign. The branch includes `origin/main` as of 13 December 2026, which raised the catalogue from 13 to 22 projects. The **Games and labs** filter covers Unity builds and browser games. Project page IDs may start with a hyphen, because the sync produces those from repository names such as `.github`. To roll back, remove `--mode candidate` from the `build` script.

## Phase 6 release candidate

Use the [local candidate commands](../../README.md#local-redesign-preview) to test the redesigned defaults without changing the Pages workflow. [Portfolio routes](../../src/portfolioRoutes.ts) selects clean project links in candidate mode. [Project page generation](../../scripts/project-pages.ts) writes one HTML file per project and adds those URLs to the candidate sitemap. Each page uses its case study summary or tagline and its local poster or the portfolio sharing image. The freelance page retains `noindex, follow`.

Both builds exclude the local tour and its assets. [Vite configuration](../../vite.config.ts) filters the public folder during the build. Keep the tour in development until its release review is complete.

The local checks covered both builds, the default and Classic layouts, both freelance audiences, the filtered catalogue, and starting and exiting Genius from a shared link. All 13 static study pages opened in Edge at 320 px without autoplay. Their canonical links and image files matched the build. A live sharing service has not fetched these local pages.

### Phase 6.5 review

In Edge at 1366 x 768, I entered a test name, chose Tahun 1 and Akidah, gathered resources and answered all five questions. The game returned to the island. Reload demo restarted at Add Player. Leaving fullscreen previously scrolled the bottom of the game out of view. [LiveProjectDemo](../../src/components/LiveProjectDemo.tsx) now restores the inline toolbar position. After rebuilding, the entire frame fit again. Exit removed the frame, restored focus to Play here and allowed a switch to TalentLink.

The blocked game showed recovery instructions after 12 seconds. Tab reached Open in new tab with visible focus. The initial homepage requested neither the game build nor the 3D scene. The résumé link returned a PDF. The Classic fallback loaded.

Edge viewport checks covered the 320 px Genius case study, the 390 px homepage and freelance page, and the homepage at 768, 1079 and 1080 px. Physical phone testing and timed first-time visitor tasks remain open. Check audio on a device with speakers before release.

### Development preview

Run `npm run dev` and append `/?view=playable` to the local address. The production homepage is unchanged. [PlayableHero](../../src/components/PlayableHero.tsx) coordinates playback with [PlayableCatalogue](../../src/components/PlayableCatalogue.tsx). Edit `FEATURED_STORIES` in [overrides.ts](../../src/data/overrides.ts) to change the featured order, notes or chapter times. The [hero styles](../../src/components/playableHero.css), [landscape](../../src/components/YardHorizon.tsx) and [catalogue styles](../../src/components/playableCatalogue.css) control the layout.

### Cross-page review

Portfolio links on the freelance preview open a new tab so the original form stays open. Reloading or closing the freelance page can still discard the draft. The site does not save the note to browser storage. In Edge, the note and USD range stayed in the original tab when the TalentLink case study opened.

The featured TalentLink summary identifies Student LMS as the published app. Switching projects, screenshots or audiences fades in the new media over 180 ms unless reduced motion is enabled. With WebGL disabled, the tour showed a still image and its menu still reached Projects.

### Freelance services

Open `/hire/?view=playable` for clients or `/hire/?view=playable&for=researchers` for researchers. The portfolio’s **Freelance services** link opens the client preview. The original `/hire/` and `/hire/?for=researchers` routes remain available.

[PlayableHire](../../src/components/PlayableHire.tsx) maps each audience to a sample project ID. Change the ID in `samples` to feature another project with a video. [HireApp](../../src/HireApp.tsx) sets the initial project type, handles service shortcuts and shares the currency between rates and estimates.

Edit `SERVICES` in [hire.ts](../../src/data/hire.ts) for starting prices. Edit `ESTIMATOR_OPTIONS` separately for scope ranges and timelines. The prices are fixed in each currency. For example, choose USD and **Estimate a store fix** to see $60–$150. **Estimate a Flutter app** starts at $120–$280 for a small change. A research prototype opens at $420–$880. The 1–3 additional days for a functional interface appear in the timeline and brief when selected.

Edge checks matched all 36 displayed price ranges to the six project types, three scopes and two currencies. Email and WhatsApp drafts matched the brief preview, including a note with special characters. No message was sent.

### Navigation and media checks

Press Tab, then Enter to skip to the project filters. The header stays visible during browsing except on screens 500 px high or shorter. It scrolls away during a live demo. At widths up to 510 px, use the featured Backend project to reach the payment example. The manual API form first mounts when opened and keeps edits when collapsed.

In Edge, the header and section links fit at 320, 390, 768, 1079, 1080 and 1440 px. Checks covered keyboard focus return, the tour to game and back, a blocked MP4 followed by a successful retry, and retaining edited JSON. The filtered tools page skipped hidden Unity and Stripe thumbnails on mobile. The full catalogue can still request those same images for nearby rows.

### Experience, contact and the optional tour

Use `#experience`, `#stack`, `#about` or `#contact` after `/?view=playable` to review each section. [PlayableBackground](../../src/components/PlayableBackground.tsx) pairs the commercial summaries with their roles. Edit dates, skills, education and contract descriptions in [portfolio.ts](../../src/data/portfolio.ts). To attach a different summary, change the role-to-contract ID in `contracts`. Edit the address, résumé and social links in [profile.ts](../../src/data/profile.ts).

**Explore kampung** opens [PortfolioTour](../../src/components/PortfolioTour.tsx) over the current page. Choose a landmark or use the menu. **Return to kampung** restores the selected stop and lighting after browsing or exiting a demo. **Back to portfolio** or Escape closes the tour. The preview keeps the 3D viewer paused between visits. The standalone `/?view=menu` still uses its original panels and theme controls.

The local tour needs the private model and posters from the local kampung export. Keep it out of the public homepage until those assets are cleared.

### Case studies and event replay

Open [TalentLink](http://127.0.0.1:5175/?view=playable&project=talentlink-job-portal-demo#projects) or use **Copy project link** in a case study. Substitute your Vite port if needed. The preview links work only where the development server is reachable. Sharing keeps the project ID and drops filters and tracking parameters. [ProjectModal](../../src/components/ProjectModal.tsx) contains the sharing controls and related project choices. Edit `CASE_STUDIES` in [overrides.ts](../../src/data/overrides.ts) to change the opening summaries and reading order. For example, moving a project after TalentLink makes it the next study after TalentLink. Catalogue order stays independent. New synced projects appear at the end until added to this list.

Choose **Software** for apps, websites and backend projects, or **Games and labs** for Unity builds and browser games. Select the active shortcut again to clear it. **Case study** opens the project without playing media. **Watch video** requests playback. The **Engineering** button jumps to the implementation details. Previous and Next cover the full collection while the catalogue retains its filter.

Open `/?view=playable#replay`, choose **Run simulation**, then **Resend payment event**. Expect two successful deliveries, one recorded event and an active subscription. **Inspect requests and responses** shows the sample JSON. **Reset example** leaves the editable API playground intact. Use `#playground` to expand that lab directly. [BackendPlayground](../../src/components/BackendPlayground.tsx) runs the example with an independent instance of the [mock API](../../src/data/backend-playground.ts).

Edge checks covered the full reading order, keyboard replay and all 13 project links at 320 px, Back and Forward, a filtered-out game, clipboard fallback, the duplicate response and a simulated checkout error. No game or video started automatically from a shared link.

### Playing a demo

At 1080 px and above, choose **Play here**, enter a temporary name and select **Play** to reach year selection. On smaller screens, TalentLink opens first. Choose **Unity game** to inspect screenshots.

Open `/?view=playable&demos=playable#projects` for the four Unity games and labs. **Play here** opens a single player below the chosen row. **Case study** can launch the same player. On narrow screens, select **Games and labs** in the filter and use the videos or screenshots. Graduation Flower Card is a separate web demo under **All projects**. Web demos without confirmed touch support also use desktop launch controls.

[Demo sessions](../../src/hooks/useDemoSession.ts) keep one player open. Scroll away and choose **Return to demo** to continue. Back, Exit and Escape ask before ending the session. Escape works when the portfolio has keyboard focus. Inside a game, use the toolbar or Back. Forward and refresh do not launch a game.

[LiveProjectDemo](../../src/components/LiveProjectDemo.tsx) shows a poster during the initial request. The browser cannot confirm whether a game in another site's frame started. After 12 seconds the toolbar area offers recovery guidance even if the game is working. Keep the new-tab link and media alternatives available.

Local Edge checks covered each embedded start screen, Genius through year selection, fullscreen entry and exit, cancellation, switching demos, focus return, the mobile gallery, both themes and video seeking at 0:22 and 0:39. Phase 2.5 checks also covered a blocked embed, Back and Forward, resizing during play and category links to Experience and Contact. See the Phase 6.5 review for the full quiz and restart checks.

**Start with one project people can play and one they can usefully explore in seconds.** Put Genius UPKK Adventure and TalentLink together on the first screen. Use Stripe Subscription Unlock for Unity to connect both sides of Azrin’s work. Each featured project should answer “What did Azrin build?” before visitors open the details.

## What to build first

| Priority | Deliverable | Ready when |
| --- | --- | --- |
| First prototype | The opening screen, one real game, a phone-friendly screenshot walkthrough and three TalentLink video chapters | A visitor can try a quiz or inspect the mobile app from the same screen. Both paths work without the tour. |
| First release | The complete catalogue, shareable case studies, backend experiment, experience, contact and freelance page | Visitors can explain Azrin’s contribution, share a specific project and contact him. Existing links and estimates still work. |
| Optional tour | Connect the yard to the same projects once the assets are cleared for release | A visitor can move from the yard to a demo and back without losing their place. |

Leave accounts, visitor scores, unlockable projects and autoplay out. The playful moments come from using the work.

## What visitors see first

In the local Classic build, the left sidebar takes 240 px. At 1440 × 900 the first project image begins around 570 px down. At 390 × 844 it begins around 785 px down. The showreel’s **Play demo** starts a video. Project play links open another tab. Playing inside the site currently takes a trip through project details, **Live demo** and **Load demo** for titles with media.

Replace the sidebar and introductory bullet list with a short header and a wide feature. Keep education and detailed skills beside work history. Use this opening copy as a starting point.

> **Azrin Amran**
>
> I build Unity games for Malaysian schools, Flutter apps and Laravel APIs.
>
> Based in Kota Bharu. Open to relocating within Malaysia.

Desktop concept, before play

```text
Azrin Amran       Work    Experience    Contact      Explore kampung    Résumé PDF

Game and software developer       Unity game          Flutter app       Backend
                                  Genius UPKK         TalentLink        Stripe
Short introduction                [ Island scene from Genius UPKK Adventure      ]
Location and relocation           [                                             ]
                                  Genius UPKK Adventure
View experience                   Build an island and try a five-question quiz.
Email me                          [ Play here ]   Open in new tab   How I built it

All projects      Games and labs            Category filter
```

Make the three choices above the image a single selector. Use a small crop of each project beside its name on desktop. The selected item has a visible underline and a programmatic selected state. The large preview changes in place. A visitor never has to choose an occupation or close a welcome screen.

On a phone, put the name, résumé and menu on one line. Follow the short introduction and email link with three text choices, **Game**, **Mobile app** and **Backend**. Show the selected project’s full name, image and available action next. At 390 × 844, aim to fit that action on the first screen. Use a compact category selector farther down in the catalogue.

Start with Genius at 1080 px and wider. Below that width, feature TalentLink so phone visitors can watch the walkthrough immediately. Explicit selections and shared project links always win. Resizing never changes the selected project or silently ends a session.

### The interaction people should remember

Choose **Play here** and the island image expands across the content column. The game loads in that exact spot, with **Exit game**, **Fullscreen** where available and **Open in new tab** in a toolbar. Keep the game’s aspect ratio and reserve space for the toolbar. Never put a second dialog over a project dialog.

Catalogue demos expand above the results. Exit removes the player and leaves the featured selection unchanged.

Before launch, say what to try, which inputs work and whether progress can be lost. Confirm the controls in the actual build before publishing instructions. Explain that the embedded game may store progress only in memory. Opening another tab starts a separate session.

**How I built it** opens a short explanation beside or below the media. Leave the game mounted and the controls unobstructed. Offer the same explanation directly from the poster. A technical reader can then follow a source link or inspect the full case study. Never rotate projects automatically.

## Give each project a different interaction

### Genius UPKK Adventure — follow a quiz round

Use **Try a five-question round** as the invitation. **Play here** loads the actual desktop build from its normal start screen. Avoid implying that the portfolio can skip the game menu.

On phones, make the existing gallery a guided walkthrough. Replace numbered buttons with **Main menu**, **Explore the island** and **Answer a question**. Each selection shows the real screenshot and a matching note. Keep **View larger** available for the portrait quiz image. Label this as a screenshot walkthrough.

> I connected island progression to five-question revision rounds. The questions and answer positions change between rounds. Each correct answer earns ten stars.

Credit Hanana Academy and Watermelon Core. Leave the full release and local ranking disclosure in the case study. Offer Evergreen STEM Virtual AI Lab next for another example of educational gameplay.

### TalentLink — follow one job application

Keep **Watch all 40 seconds**. Add three chapter buttons that seek in the existing video. Visitors can follow one task from a job listing to the calendar. These positions were checked against frames in the local recording.

| Button | Video position | Visible evidence |
| --- | --- | --- |
| View a role | 0:15 | Junior Flutter Developer job details |
| Track the application | 0:21 | The role in the Applied list |
| See the interview | 0:24 | The demo interview on the calendar |

> I built the Flutter app for iOS and Android and connected it to Laravel APIs. It shipped as Student LMS. This public walkthrough uses fictional data.

Name the public repository **Demo source**. Distinguish it from the confidential client code. Link both stores. Offer Hopboard next to show a different Flutter use case.

### Stripe Subscription Unlock for Unity — replay an event

Open the prototype video at 0:32 for checkout or 0:36 for the server confirmation diagram. The full 60-second video remains available. Explain the boundary between the C# client and the PHP service. Label the flow as illustrated and the project as a tested prototype.

Below that explanation, ask **What happens if the same event arrives twice?** Link to a separate, clearly labelled browser simulation in the existing backend playground.

1. **Run simulation** creates a local demo session, simulates checkout and sends the sample completion event. Show one recorded event and an active subscription.
2. **Resend payment event** reuses the same event ID. Show both responses side by side on desktop, stacked on phones. The second returns `200` with `duplicate: true`. The event count stays at one.
3. **Inspect requests and responses** reveals the sample JSON. **Reset example** clears only this example. The guided exercise makes no payment request and never opens the Stripe sandbox.

This gives a phone visitor a working interaction even when Unity cannot run. A second exercise about booking the same appointment twice can wait until visitors have tried the first one.

## Make a project easy to forward

Start each case study with the project name, Azrin’s contribution, its release status and one piece of evidence. Follow with the demo, one engineering decision and the existing credits and disclosures. Use the project’s actual evidence, such as a store listing, public build or recorded walkthrough. Do not invent usage figures.

Place **Copy project link** next to the title. A recipient should land on the selected work with the résumé and email in reach. For applications, use the TalentLink link for Flutter roles, Genius for game roles and Stripe for roles spanning both. No separate recruiter site is needed.

End the case study with **Email Azrin about this project** and one relevant next project. Prefill only the public project title in the subject. Show the email address for anyone without a mail app. Returning to the catalogue restores the filter, scroll position and focus.

## The rest of the site

1. **All projects** uses a compact list with a thumbnail, title, one-line contribution and the relevant action. Keep all categories. Add a **Games and labs** filter across Games and EdTech so a visitor can find every tested game or lab in one place. Use the selected project’s existing details for screenshots, source links, credits and technical notes.
2. **Experience** brings the existing commercial work forward. Link Hanana Academy to Genius and include the IKTISASS contract under independent work. Reuse the existing commercial summaries and retain their closed-source labels. Put education and the full technical stack below the roles. Make the résumé and experience reachable from the header.
3. **Backend playground** shows a short invitation to try the existing sample requests. Expand the full lab on demand and when arriving at `#playground`. Preserve demo and sandbox labels, errors and payment boundaries.
4. **About and contact** pairs the existing portrait with a short first-person account of building learning games and apps in Malaysia. Include location, relocation, email, LinkedIn and GitHub. Use **Freelance services** for `/hire/` so employers can contact Azrin directly.
5. **Freelance page** gets the same typography and compact navigation in a separate pass. Put audience selection and a relevant work sample before services. Keep rates, RM/USD selection, estimator, workflow and contact intact. Preserve the link back to projects.

### The kampung is the optional tour

Keep the existing 3D yard at `/?view=menu`. A visitor who selects **Explore kampung** can choose Day, Evening or Night. Label the destinations by action, such as **Projects** beside the congkak board and **Contact** beside the letterbox. Selecting the board opens the same project collection. Use the planned paper noticeboard for reading, then give the game a full, unobstructed player. Suspend the yard while a game runs. Return to the same landmark on exit.

Give the tour one interaction worth discovering. Focus **Projects** and the lamp by the congkak board responds. Select it to open the featured work. In reduced motion or still mode, highlight the destination without a camera move. Offer **Back to portfolio** at every stop. Preserve the selected project when switching views.

This replaces the proposed tour-first default in the earlier local kampung release plan for this redesign. Its asset and publication safeguards still apply. Hide the tour link until the scene can ship.

## Visual direction

Borrow the colour of the yard at dusk. Let the game artwork fill the largest surface. Keep the content around it flat, left-aligned and quiet. A small pelita lamp beside **Explore kampung** can light on focus or hover. Reserve this detail for the entrance to the yard.

| Element | Proposed treatment |
| --- | --- |
| Colour | Foliage `#212C25` for dark surfaces, rice paper `#F1EEDB` for text or light surfaces, pelita amber `#ECC27B` for the primary action with dark text, leaf `#687361` for dividers, deep teal `#115E56` for links on light surfaces. |
| Type | Keep self-hosted IBM Plex Sans. Use 56–72 px desktop and 34–40 px phone headings, 16–18 px body text, and IBM Plex Mono only for code. |
| Layout | Maximum width 1280 px, 5/7 column split, 32 px desktop gap and 16 px phone gutters. Use 8 px spacing increments, 4 px control corners and at least 44 px targets. Use solid panels only for controls and reading surfaces. |
| Motion | Expand the selected poster over about 220 ms. Use an instant change with reduced motion. Keep sound off until requested and make focus visible in both themes. |

During implementation, record accepted values once in [DESIGN.md](../../DESIGN.md) and reuse the existing Radix theme and CSS. The current menu links Day and Night to the site theme through `syncLighting`. In the redesigned tour, changing the yard lighting should leave the reading theme unchanged.

## Implementation and checks

### 1. Prove one playable project locally

- [ ] Start with Genius UPKK Adventure. Add a development-only `/?view=playable` branch in `src/App.tsx` and test it with `npm run dev`. Preserve the current development menu and production defaults. Extend `HeroShowreel` and `LiveProjectDemo` in `src/components/` so one click requests the frame. Route **Play here** from `ProjectShowcase` and `ProjectModal` to that same player. Close project details before showing the player.
- [x] Keep a single active demo. Show a loading message, retain the existing slow-load hint after 12 seconds and offer retry, screenshots or video when available, and a separate tab. A frame load event alone cannot confirm gameplay. Keep recovery actions available even after it fires.
- [ ] Save the original page or drawer trigger and scroll position before closing a details dialog. Return focus there on exit. A direct visit without a trigger falls back to `#projects`. If a filter hides a shared project, show its details independently and restore the filter on close.
- [ ] Verify the actual game accepts input, completes a quiz and restarts. Check that fullscreen exits cleanly. Ending play must remove the frame and stop its audio. Warn about lost progress before ending or reloading a session.
- [ ] When switching to another project, video or tour during play, offer **Keep playing** and **End game and continue**. Scope the 1080 px rule in `src/index.css` to new Unity launches in the redesign. After a resize, leave the active frame visible with a desktop notice and an accessible exit.
- [ ] Test the phone walkthrough and TalentLink chapters in this first prototype. Add optional chapter labels and times by project ID in `src/data/overrides.ts`. Reuse the video element in the selected view. Seek after metadata loads and leave native controls available. If seeking fails, offer normal playback. When a clip changes, recheck its chapter timings before publishing. Provide a text summary and captions for any spoken content.

### 2. Apply the pattern to the catalogue

- [x] Select featured entries from merged `PROJECTS` in `src/data/portfolio.ts`. Define the ordered IDs `genius-upkk-adventure`, `talentlink-job-portal-demo` and `unity-subscription-unlock` in `src/data/overrides.ts`. Skip missing entries. The synced `featuredInReel` flag excludes Genius and takes precedence over overrides, so leave it for Classic. Edit demo settings through overrides or the source repository’s `portfolio.json`. Preserve disclosures and client restrictions. Leave generated JSON alone.
- [ ] The local data contains 13 projects. Test all four Unity candidates individually. These are Genius UPKK Adventure, Evergreen STEM Virtual AI Lab, Virtual Biology Lab (Form 5) and FunMath. Check the web embed for Graduation Flower Card separately. A store or download URL alone never qualifies for **Play here**.
- [ ] Respect `mobileOk` and the Unity launch limit. Where inline play is unavailable, offer **Watch video** or **View screenshots** and a desktop note. Label the external option explicitly. Test touch and keyboard before widening support. Preserve the current iframe sandbox and referrer policy. If a build fails, fall back to media and a direct link.
- [x] Give projects shareable addresses using stable IDs. Use `/?view=playable&project=genius-upkk-adventure#projects` in development and drop `view=playable` when the new homepage ships. Open details without loading a game. Allow a missing trigger in `App.tsx` and `ProjectModal.tsx`. On close, focus the projects section if there is no originating button. Preserve category and section links, support Back, and fall back to the project list for unknown IDs.
- [x] Reuse `src/hooks/useCopyFeedback.ts` for sharing. Build the link from the portfolio address and known project ID. Exclude unrelated query parameters and session state. When clipboard access fails, show a selectable URL. Test it in a fresh tab.
- [x] Add the replay exercise to `src/components/BackendPlayground.tsx`. Use a fresh `createMockApi()` from `src/data/backend-playground.ts` and its sample payloads. Use the ID returned by checkout. Isolate the exercise from the editable playground session. If a step fails, show its actual response and offer reset. The interface showed one recorded event after two deliveries in Edge.

### 3. Integrate the whole site

- [ ] Update the portfolio layout in `App.tsx` and shared navigation in `src/components/DocsShell.tsx`. Keep Classic accessible at `/?view=classic`. Reuse `ExperienceSection`, `TechnicalStack`, `BackendPlayground`, `AboutBand` and `ContactFooter`. Check `src/HireApp.tsx` separately before applying its layout changes.
- [ ] Connect `src/scene/KampungMenu.tsx` and `kampungNavigation.ts` to the same project selection and exit behavior. Keep visible HTML links, still-image fallback and keyboard access. Do not require a graphics context for the résumé or project list.
- [ ] Test the redesign under `npm run dev` at 320, 390, 768, 1079, 1080 and 1440 px widths. Check both themes, keyboard navigation, reduced motion, blocked frames, disabled WebGL and a physical phone. Confirm the homepage requests neither a game build nor the 3D yard before interaction.
- [ ] Run `npm run typecheck`, `npm run build` and `npm run preview`. The production preview excludes development-only views. First verify that Classic and `/hire/` still work. Repeat the redesign checks in a local production build once the new entry point is enabled for release testing.
- [ ] Check the following tasks with first-time visitors. The times are proposed design targets. If people miss an action, adjust its wording or position before adding more controls.

| Starting point | Task | Proposed pass condition |
| --- | --- | --- |
| Homepage | Name the two kinds of development Azrin does | Both are clear within 10 seconds, without scrolling or opening the tour. |
| Hiring manager on a phone | Find a shipped app, explain Azrin’s part and locate the résumé | Within 30 seconds, the visitor identifies Student LMS and distinguishes the public demo from the shipped app. |
| Desktop game preview | Start a quiz, exit and move to TalentLink | One click requests the build. The visitor can finish a round and switch without lingering sound or lost focus. |
| Shared project link | Open the link signed out, then contact Azrin | The correct case study opens with no autoplay. The email subject names the project. |
| Backend experiment | Replay the sample event | Two deliveries leave one event. Reset leaves the visitor’s manual requests intact. |
| Optional tour | Open Projects and return from a demo | The same project and landmark are still selected. All actions also work without orbiting. |

Update [README.md](../../README.md) with the accepted routes and demo authoring steps at implementation time. Keep the existing public entry points and private scene exports unchanged until explicit release approval. If a preview fails, retain Classic as the default and disable only the affected embed.
