# Playbook

A static web app for drawing 7v7 flag football plays. It lives at `/playbook/`
and needs no build step or server: plain JavaScript modules and an SVG field.

## Using it

- Click a player, pick a preset route (the 1-9 route tree plus extras), then drag the dots to edit it.
- Double-click a route line to add a point, double-click a dot (or right-click it) to remove it.
- **Draw your own** lets you click out a custom route. **Motion** adds a dashed pre-snap move; the route then starts where the motion ends.
- **Defensive zones:** select a defender, stay on the **Zone** tab and pick Flat, Hook / curl, Deep third, half or quarter (or a custom zone). A line runs from the defender to the ellipse. Drag the ellipse to move it, the square handles (or the sliders) to resize it, and type a label. **Draw zones for this look** under Formations & players gives every defender a zone for Cover 2, 3 or 4 in one click, and the zones follow if you change the look. The **Path** tab is still there for man or blitz paths.
- **Print sheets** (the Sheets button): build an ordered list of plays and print them on pages of any size. Choose Letter, A4, a 5 x 3 in wristband card, an index card, or type any width and height in inches or cm. Either fill the page with a columns x rows grid, or set the size of each play and let it fit as many as it can. Margin and gap are adjustable; plays can be numbered, titled and bordered, and **Zoom to the action** crops each diagram to the players and routes so they print larger. Letters and lines are enlarged automatically on small cards. Save as PDF from the print window to keep a file. Sheets are saved in the browser and travel inside **Export playbook**.
- Offense / Defense / Both limits what is shown, printed and exported.
- Field width, length and backfield depth are configurable. Position labels are editable (defaults are letters).
- Plays autosave in the browser. **Save file** writes a `.play.json`, **Export playbook** writes a `.playbook.json`, **Share link** puts the play in the URL, **Print** gives one play per page with the title in the corner.

## Library

The **Library** button opens the Diamond Dawgs playbook (12 offensive plays, 9 defensive patterns with rushers) and a set of concept diagrams (Smash, Curl-Flat, Snag, Stick, Mesh, Flood, Four Verticals, bunch and trips ideas, plus defensive zone pieces). Concepts show only the players and routes that matter. Any entry can be opened as a new play, flipped left to right, or mixed into the play you are editing (take the right or left half, only routes or only zones). The data lives in `js/library-data.js`; `js/library.js` builds and mixes entries.

## Layout

| File | Role |
| --- | --- |
| `js/model.js` | play data model, defaults, validation of anything imported |
| `js/routes.js` | route presets and zone presets (points relative to the player) |
| `js/formations.js` | 7v7 offense formations and defensive looks |
| `js/state.js` | editor actions, undo/redo, hit testing (no DOM) |
| `js/sheet.js` | print sheet layout maths, page presets, sheet markup (no DOM) |
| `js/sheets-ui.js` | the Print sheets dialog |
| `js/render.js` | SVG output for the editor, export and print |
| `js/share.js` | compact share-link encoding |
| `js/storage.js`, `js/export.js` | local library, downloads, PNG |
| `js/app.js` | page wiring |

A zone is a route of kind `zone` on a defender: one point (the ellipse centre,
relative to the defender), `zone: {rx, ry}` half-axes in yards, and a `label`.

Coordinates are yards: `x` from the left sideline, `y` from the line of
scrimmage (negative is the backfield). Route points are stored relative to
their player.

## Running locally and testing

```
python3 -m http.server 8000      # then open http://localhost:8000/playbook/
node --test playbook/tests/core.test.mjs
```

Opening `/playbook/?debug` exposes `window.__playbook` for automated browser checks.

## Defense calls

Every defense has a call (a number and a dog breed, like "3 Bulldog") that says what coverage it is and who rushes. Every defense is drawn against the offense we see most: three receivers on one side, two on the other and no back (F in the slot). Against trips left, mirror it. Rushers always start in their coverage spot and go on a 5 count, and zone defenders start 3 to 5 yards off the line and drop on the snap. V rushes first on every call except Pitbull (S is the blitzer) and Rottweiler (V is the robber and nobody rushes).

| Call | Coverage | Rusher(s) |
|---|---|---|
| 3 Bulldog | Cover 3 | V |
| 3 Coyote | Looks Cover 2, plays Cover 3 | V |
| 2 Boxer | Cover 2 | V |
| 4 Corgi | Quarters | V |
| 1 Husky | Man, all six eligibles covered (S on the center), inside leverage | V |
| 3 Wolves | Cover 3, two rushers from the two-receiver side | V and W |
| 1 Rottweiler | Man with a free safety and V as a robber in the short middle | none |
| 1 Pitbull | Man, safety blitz (V soft over the middle) | S |
| 4 Shepherd | Goal line lanes (four across) | V |

The number is the coverage family: 1 = man, 2 = two deep, 3 = three deep, 4 = four deep or across. The name says which version and who rushes.

**Defensive philosophy: bend, do not break.** Linebackers (W, M, N, V) cover the middle tight. We give up the flats and short throws to the sideline, and tackle them. Nothing deep, nothing through the middle. In Cover 2 the corners (L, R) start in the flat but bail to the deep outside hole if their man goes vertical. When a corner bails, the linebacker on his side floats to the flat so a dump pass is never open. If the offense beats Cover 2 with a corner route and a flat dump twice, call 4 Corgi. Against trips, N (or W if trips are left) takes the trips flat and S shades toward trips. Cover 3 corners keep outside leverage, man defenders keep inside leverage.

**Corner rush rule.** If a corner (L or R) rushes, the linebacker on that side floats over into the corner's flat, and the middle linebacker slides over to cover the vacated hook. No call sends a corner today, so the rule is there for a call you add.
