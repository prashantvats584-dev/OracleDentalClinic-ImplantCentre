# Oracle Dental Clinic and Implant Center — Static Website

Ultra-fast, single-page, SEO-optimized static website for **Oracle Dental Clinic and Implant Center** (**Dr Prashant Kumar Vats**) in **Chipiyana Buzurg, Ghaziabad / Greater Noida (201009)**.

Built with plain semantic HTML, lightweight CSS, and minimal deferred Vanilla JavaScript for fast loading on 2G/3G networks, GitHub Pages, and Netlify.

---

## Project Files

- `index.html` — Semantic HTML5 page, local SEO copy, FAQPage & Dentist/LocalBusiness JSON-LD structured data.
- `styles.css` — Responsive, accessible stylesheet using system fonts and zero external CSS dependencies.
- `script.js` — Centralized `CLINIC_CONFIG`, WhatsApp appointment CTA binding, appointment form builder, lazy Google Maps loader, and genuine reviews renderer.
- `images/dr-prashant-kumar-vats.webp` — Lightweight WebP portrait slot for Dr Prashant Kumar Vats.
- `netlify.toml` — Zero-build Netlify publish configuration with long-term caching and security headers.
- `robots.txt` & `sitemap.xml` — Search engine crawl helpers.

---

## 1. How to Run Locally

Because this is a pure static site, you can run it with any lightweight HTTP server (or open `index.html` directly):

### Option A: Using Python
```bash
python3 -m http.server 3000
```
Then open `http://localhost:3000` in your browser.

### Option B: Using Node.js (if installed)
```bash
npm install
npm run dev
```

---

## 2. How to Upload to GitHub

1. Create a new repository on [GitHub](https://github.com/new) (for example, `oracle-dental-clinic`).
2. Initialize and push your project files from the project folder:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Oracle Dental Clinic website"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/oracle-dental-clinic.git
   git push -u origin main
   ```
3. *(Optional for GitHub Pages)*: Go to **Repository Settings → Pages**, set Source to **Deploy from a branch**, select `main` and `/ (root)`, and click **Save**.

---

## 3. How to Connect GitHub Repository to Netlify

1. Log in to [Netlify](https://app.netlify.com/) and click **Add new site → Import an existing project**.
2. Choose **Deploy with GitHub** and authorize access to your repository.
3. Select your `oracle-dental-clinic` repository.
4. Build settings (automatically handled by `netlify.toml`, or verify manually):
   - **Build command**: *(leave empty)*
   - **Publish directory**: `.`
5. Click **Deploy site**. Your site will go live in seconds and redeploy automatically whenever you push updates to GitHub.
6. Add your custom domain under **Domain management** in Netlify and enable HTTPS.

---

## 4. How to Configure Clinic Settings (`script.js`)

Open `script.js` and edit the `CLINIC_CONFIG` object at the very top of the file:

```js
const CLINIC_CONFIG = {
  name: "Oracle Dental Clinic and Implant Center",
  doctor: "Dr Prashant Kumar Vats",
  phone: "7011961515",
  whatsapp: "7011961515",
  address: "Shop No. 47, KTS Complex, Jaat Chowk, Near Dolphin Public School, Chipiyana Buzurg, Ghaziabad, Uttar Pradesh 201009, India",
  openingTime: "09:00",
  closingTime: "21:00",
  website: "https://oracledentalclinicimplant-bestdentist.netlify.app/",
  mapsEmbedUrl: "REPLACE_WITH_GOOGLE_MAPS_EMBED_URL",
  mapsDirectionsUrl: "REPLACE_WITH_GOOGLE_MAPS_DIRECTIONS_URL",
  googleReviewUrl: "REPLACE_WITH_GOOGLE_REVIEW_URL"
};
```

### How to Change Phone Number
1. Update `phone` in `CLINIC_CONFIG` inside `script.js` (10-digit number without spaces, e.g. `"7011961515"`).
2. For best no-JS / HTML-first consistency, also search and replace `7011961515` in `index.html`.

### How to Change WhatsApp Number
1. Update `whatsapp` in `CLINIC_CONFIG` inside `script.js` (10-digit number, e.g. `"7011961515"`).
2. Also update the fallback `https://wa.me/917011961515` URLs in `index.html` if changing to a different number.

### How to Change Google Maps (`mapsEmbedUrl` and `mapsDirectionsUrl`)
1. Open your clinic's verified **Google Business Profile** on Google Maps.
2. **For Directions (`mapsDirectionsUrl`)**: Click **Share → Copy link** (e.g. `https://maps.app.goo.gl/...`) and paste it into `mapsDirectionsUrl` in `script.js`.
3. **For Interactive Map Embed (`mapsEmbedUrl`)**: Click **Share → Embed a map**, copy **only the `src="..."` URL** inside the `<iframe>` code, and paste it into `mapsEmbedUrl` in `script.js`.
   - Note: The map iframe loads only when a visitor clicks **Load Interactive Map** so initial page load stays fast on slow mobile networks.

### How to Change Google Review URL (`googleReviewUrl`)
1. In your **Google Business Profile Manager**, open **Ask for reviews** (or copy your Google Maps profile reviews link).
2. Paste that URL into `googleReviewUrl` in `script.js`.
3. The **View All Google Reviews** button will automatically link directly to your Google Reviews page.

### How to Change Website URL
1. Update `CLINIC_CONFIG.website` inside `script.js` if moving to a custom domain (currently `https://oracledentalclinicimplant-bestdentist.netlify.app/`).
2. Update `<loc>` inside `sitemap.xml` and `public/sitemap.xml` to match.
3. Update the `Sitemap:` line inside `robots.txt`.

---

## 5. How to Replace Images

1. Prepare a compressed WebP portrait photo of Dr Prashant Kumar Vats (recommended dimensions: **480×560 px** or **600×700 px**, file size under **60 KB**).
2. Replace `images/dr-prashant-kumar-vats.webp` with your new WebP file using the exact same filename.
3. No code changes are required.

---

## 6. How to Update Genuine Testimonials

Only add real, clinic-supplied patient reviews (never invent fake reviews or ratings).

Open `script.js` and add objects to the `GENUINE_REVIEWS` array:

```js
const GENUINE_REVIEWS = [
  {
    author: "Ramesh Sharma",
    treatment: "Dental Implant Consultation",
    date: "November 2026",
    text: "Very clear explanation and comfortable consultation at Jaat Chowk."
  }
];
```

Each entry is rendered automatically inside the **What Our Patients Say** section above the **View All Google Reviews** card.
