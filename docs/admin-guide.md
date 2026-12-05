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

1. **Access token: made by the repository owner (`nelotson-hub`), then given to the admin.**
   GitHub doesn't allow a collaborator to make a limited token for someone else's personal repository, so the owner makes it. The admin doesn't need a GitHub account.
   Signed in as `nelotson-hub`: GitHub → Settings → Developer settings → Personal access tokens → **Fine-grained tokens** → Generate new token.
   - Token name: `Grone website admin`. Resource owner: `nelotson-hub`.
   - Repository access: **Only select repositories** → `Grone-Global`
   - Permissions → Repository permissions → **Contents: Read and write**. Nothing else; Metadata is added automatically.
   - Expiration: up to 366 days. **Write the expiry date down.** Before it runs out, make a new one the same way and give it to the admin.
   - Copy the token. GitHub shows it only once. Send it to the admin privately, not in a group chat.
   - If the admin leaves or the token leaks: GitHub → the same page → **Revoke**. Their access stops immediately.
2. **Hostinger auto-publish** (from Hostinger's own guide):
   1. **Back up first:** hPanel → Files → Backups (or download `public_html` from File Manager). Hostinger's guide doesn't say what the first Git deploy does with files already there.
   2. hPanel → Websites → gronegloballtd.com → **Manage site** → sidebar **Advanced → Git** → **Connect with GitHub**.
   3. When GitHub asks, install and authorize the **Hostinger** app for the `Grone-Global` repository.
   4. Repository: `nelotson-hub/Grone-Global`. **Branch: `production-build`** (not `main`). Root directory: `public_html`. Click **Deploy**.
   5. Auto-deployment is on by default. There's no webhook to add. It's in the **Auto-deployment** dropdown on the Git page if you ever need to pause it.

**Important:** after this, anything pushed to `main`, by the admin or a developer, goes live within minutes.

## Logging in

1. Open https://gronegloballtd.com/admin/ on a laptop. A phone works, but it's cramped.
2. Click **Sign In Using Access Token** and paste the token from the owner. (Ignore "Sign In with GitHub": it isn't set up.)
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
