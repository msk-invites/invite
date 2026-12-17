# MSK Invites

A buildless static website for custom digital invitations. The home page is `index.html`; the David and Sukirtharani sample is at `suki/index.html` and loads at `/suki/`.

## Preview locally

From the repository root, run:

```powershell
python -m http.server 8080
```

Open `http://localhost:8080/` for the home page, `http://localhost:8080/suki/` for the wedding invitation, and `http://localhost:8080/wasmianaaz-abdulkalam-invitation/` for the engagement invitation.

## Add another invitation

1. Create a folder named for its URL, such as `arun-priya/` for `/arun-priya/`.
2. Add an `index.html` in that folder. You can copy `suki/index.html` as a starting point, then replace names, dates, location, contact details, photos, and music.
3. Give the new invite its own `assets/` folder for its styles, script, photos, and music. In its HTML, reference them as `assets/filename`.
4. If copying the Suki invitation, update `WEDDING_TIME` in the new invite's `assets/script.js`. Its countdown will then be independent.
5. Add a link to the new page in the home page's samples section.

Each invite is a separate static page. No account, database, or build step is required.

## Deploy

Publish the whole repository as the root of `MSKINVITES.com` on a static host. Keep `index.html`, the home page `assets/`, and invitation folders together. The site requires no package installation or build command.

- **Netlify:** drag the folder into Netlify Drop, or use it as the publish directory.
- **GitHub Pages:** use a custom domain and publish from the repository root.
- **cPanel / shared hosting:** upload the whole repository to `public_html`.

Google Fonts requests are optional; system fonts keep the site readable if they cannot load.

## Music behavior

The supplied track starts after the guest selects the seal or **Open Invitation**, which complies with browser autoplay policies. It loops while the invitation is open, and a floating button lets the guest pause or resume it.

## Files

- `index.html` and `assets/home.css` — MSK Invites home page
- `suki/index.html` — David and Sukirtharani invitation
- `suki/assets/styles.css` and `suki/assets/script.js` — invitation styles and interactions
- `suki/assets/david-sukirtharani.jpg` and `suki/assets/anbil-avan-bgm.mp3` — invitation media
- `wasmianaaz-abdulkalam-invitation/` — engagement invitation with its own assets
