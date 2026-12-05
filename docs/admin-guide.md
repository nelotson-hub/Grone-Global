# Grone Global website — admin guide

The admin panel is at **https://gronegloballtd.com/admin/**. From there you can change:

- Products and prices: add a product, edit it, hide it, or change the order
- Phone, WhatsApp, email and address
- Instagram, Facebook and TikTok links (they appear in the footer once filled in)
- Homepage text: the top section, the bucket-photo section and the "What we do" cards
- The bucket-section photo

Pages can't be added from the admin, and the hero video can't be changed there. Ask your developer for those.

---

## One-time setup (owner / developer)

1. **Admin's GitHub account.** The admin creates a free account at github.com. The repository owner invites them:
   GitHub → `nelotson-hub/Grone-Global` → Settings → Collaborators → Add people.
2. **Access token.** The admin, signed in to GitHub, creates a token:
   GitHub → Settings → Developer settings → Personal access tokens → **Fine-grained tokens** → Generate new token.
   - Repository access: **Only select repositories** → `Grone-Global`
   - Permissions → Repository permissions → **Contents: Read and write**. Nothing else; Metadata is added automatically.
   - Expiration: up to 1 year. **Write the expiry date down.** When it expires, the admin makes a new one the same way.
   - Copy the token. GitHub shows it only once.
3. **Hostinger auto-publish.** In hPanel → Websites → gronegloballtd.com → Advanced → **Git**:
   repository `nelotson-hub/Grone-Global`, branch **`production-build`**, install path `public_html`, and turn **Auto Deployment** on.

## Logging in

1. Open https://gronegloballtd.com/admin/ on a laptop. A phone works, but it's cramped.
2. Click **Sign In Using Access Token** and paste the token. (Ignore "Sign In with GitHub": it isn't set up.)
3. The browser remembers you. On a shared computer, log out when finished (top-right menu).

## Making a change

1. Open **Website content**, then choose **Products & prices** or **Homepage text, contact details & social links**.
2. Edit, then click **Save**.
3. The live site updates in about **2–5 minutes**. Refresh the site to check.

**If a change doesn't appear after 10 minutes**, the safety check probably stopped it. The live site keeps its last good version. Common causes:
- a price of 0 or left empty
- two products with the same name
- every product hidden
- a WhatsApp number with `+` or spaces
- a social link without `https://`

Your developer can see the exact reason on GitHub → Actions.

## Notes on products

- **Category** picks the catalog tab: Interior Finishes, Exterior & Weather, or Surface Prep. Surface Prep products show putty grades instead of colour swatches when ordering.
- **Hide** a product instead of deleting it if it might come back.
- **Coverage for the estimator** is square metres per litre for **one coat**. Use the low end of the range, so customers don't under-buy.
- Renaming a product is fine. Customers' quotes and orders use whatever name is shown at the time.

## Photos

Upload straight from your phone. Photos are converted to WebP and shrunk to at most 1600 px automatically before upload, so the site stays fast. Keep the same landscape shape as the current photo, or it may be cropped.
