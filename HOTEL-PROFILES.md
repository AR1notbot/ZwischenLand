# Hotel Profile v0.1 — test branch

One source template (`templates/hotel-profile-v01.html`), common CSS (`css/hotel-profile-v01.css`), shared hotel records (`content/hotels-v05.js`). The existing home and Übernachten cards read the same records. After edits run `node scripts/build-hotel-profiles.mjs` then `node scripts/build-hotel-profiles.mjs --check`. Generated profile HTML is committed for static GitHub Pages; no server or runtime fetch required. Preserve all existing hotel URLs. Missing photos use explicitly marked placeholders; add local image src, alt and credit only after approval. `active:false` remains unchanged. External website choice, photo rights and visual review require author confirmation before merge. Main not changed.

Preview locally: download this branch as ZIP, unpack, open `index.html` in a browser. 

Sources per hotel are in `content/hotels-v05.js`.
