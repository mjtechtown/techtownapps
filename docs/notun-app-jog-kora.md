# TechTown Apps — nijei kivabe app jog/bodlaben

Website-er shob app-er tottho ekta file-e: **`public/apps.json`**.
Ei file bodlalei website bodle jay — Cloudflare 1–2 minute-e nijei notun version uthiye dey. Kono software lage na, browser-ei hoy.

## File edit korar niyom (GitHub website-e)

1. https://github.com/mjtechtown/techtownapps e jan
2. `public` folder → `apps.json` e click korun
3. Upore dan dike **pencil ✏️** (Edit) chapun
4. Bodlano shesh hole **Commit changes…** → abar **Commit changes**
5. 1–2 minute por https://techtownapps.pages.dev refresh korun

> Shabdhan: comma `,` ar quote `"` thik rakhte hobe. Bhul hole site-e app list ashbe na. Shondeho hole https://jsonlint.com e paste kore "Validate" chapun — sobuj hole thik ache.

## Ekta app-er shob ghor (field)

```json
{
  "id": "multidesk",                 // link hobe /apps/multidesk  (choto hater, space chara)
  "slug": "fusonity",                // na dileo hoy: link-e id-r bodole ei naam dekhabe
  "name": "MultiDesk",
  "status": "live",                  // "live" = dekhabe, "soon" = Coming soon, "hidden" = lukano
  "icon": "/assets/apps/multidesk.png",
  "platforms": ["windows", "android"],
  "summary": "Home page card-e choto lekha",
  "tagline": "App page-e naam-er nicher blue line",
  "description": "App page-er boro lekha",
  "requirements": "Windows 10/11 · Android 6.0 and newer",
  "downloads": [
    { "key": "android", "label": "Download for Android", "kind": "APK" },
    { "key": "windows", "label": "Download for Windows", "kind": "Setup" }
  ],
  "otherDownloads": [ { "key": "android32", "label": "Android APK for old 32-bit phones" } ],
  "featuresTitle": "Features section-er heading",
  "featuresIntro": "Heading-er nicher line",
  "features": [ { "title": "...", "text": "..." } ],
  "install":  [ { "title": "Download", "text": "..." } ]
}
```

(`//` diye lekha comment gulo shudhu bojhanor jonno — asol file-e diben na.)

### Bangla lekha (`"bn"`)

Website-e English/বাংলা toggle ache. Prottek app-e ekta `"bn": { ... }` ghor thake — sekhane oi app-er lekha gulor Bangla. Ja `bn`-e nai, Bangla mode-e-o seta English-e dekhabe. Jemon:

```json
"bn": {
  "summary": "...",
  "tagline": "...",
  "description": "...",
  "requirements": "Android 7.0 বা নতুন",
  "downloads": [ { "key": "android", "label": "অ্যান্ড্রয়েডের জন্য ডাউনলোড", "kind": "APK" } ],
  "featuresTitle": "...", "featuresIntro": "...",
  "features": [ { "title": "...", "text": "..." } ],
  "install":  [ { "title": "...", "text": "..." } ]
}
```

## Kaj onujayi

**App lukate:** `"status": "live"` ke `"hidden"` korun.

**Coming soon theke live korte:** `"status": "soon"` ke `"live"` korun (download file release hoye thakte hobe — nicher "download file" dekhun).

**Notun app jog korte:**
1. Icon upload: `public/assets/apps` folder → **Add file → Upload files** → PNG icon (256×256 bhalo) din, nam dien jemon `myapp.png`.
2. `apps.json` e sheshe ekta app-er `{ ... }` block copy kore paste korun (ager block-er `}` er por `,` dite bhulben na), tarpor lekha bodlan.
3. Prothome `"status": "soon"` rakhun.

**Nijer repo-te release kora app (jemon Auto Reloader):** Website repo-r robot protি ghonta oi repo-r latest release dekhe `releases.json` nijei update kore (`.github/workflows/sync-releases.yml`). Notun emon app jog korte oi file-e ekta line jog korte hobe.

**Download file (APK/EXE):** Egulo app-er build robot (GitHub Actions) nijei ei repo-r **Releases**-e upload kore ar `public/releases.json` update kore. Haate korte chaile:
1. Repo → **Releases → Draft a new release**
2. Tag: `myapp-v1.0.0`, file gulo upload kore **Publish**
3. `public/releases.json` edit kore app-er jonno eta jog korun:
```json
"myapp": {
  "version": "1.0.0",
  "tag": "myapp-v1.0.0",
  "date": "2027-01-10",
  "files": {
    "android": { "name": "MyApp-1.0.0.apk", "size": 12345678 }
  }
}
```
`files`-er `android`/`windows` key gulo `apps.json`-er `downloads`-er `key`-er shathe mil thakte hobe. `size` byte-e (file-er Properties-e "Size" er boro number-ta).

## Download link

App-er download link shob somoy: `https://techtownapps.pages.dev/download/<app-id>/<key>`
Jemon: `https://techtownapps.pages.dev/download/multidesk/android` — video description-e eta dile shob somoy latest version download hobe.
