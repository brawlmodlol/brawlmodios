# Static app data

`apps.json` is the static app manifest used by the KSign section on the homepage. It is intentionally an empty JSON array for this design-only stage.

When KSign apps are ready, add records in this format:

```json
[
  {
    "appName": "KSign",
    "displayName": "KSign",
    "certName": "Certificate display name",
    "status": "signed",
    "plist": "example.plist",
    "order": 1
  }
]
```

Place the matching IPA in `ipa/ksign/` and the install manifest in `plists/ksign/`. The homepage reads the JSON as a static file; this directory does not contain or run a server-side backend.
