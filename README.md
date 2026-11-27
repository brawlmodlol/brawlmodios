# BrawlMod iOS — GitHub Pages edition

This is the static-site version of BrawlMod iOS, prepared for GitHub Pages.

## Publish with GitHub Pages

1. Upload the contents of this folder to the root of a GitHub repository.
2. In **Settings → Pages**, choose **Deploy from a branch**, select `main`, and select `/ (root)`.
3. Save and wait for GitHub Pages to publish the site.
4. Add your custom domain in the Pages settings and configure the DNS records at your DNS provider.

## Project layout

- `index.html`, `css/`, `js/`, `images/`: website frontend.
- `backend/apps.json`: static KSign app manifest (currently empty).
- `ipa/ksign/`: empty location for future KSign IPA files.
- `plists/ksign/`: empty location for future KSign installation manifests.
- `files/`: static downloadable resources, currently the DNS profile.
- `certificates/`: placeholder page for the future certificate library.

There is no admin panel or Node.js server in this version. App data is read from `backend/apps.json` as a static file.

## Add a KSign app later

Add the IPA to `ipa/ksign/`, its matching installation manifest to `plists/ksign/`, and a record to `backend/apps.json`. The homepage reads the static manifest and displays KSign entries.
