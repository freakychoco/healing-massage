# Healing Massage website

Responsive one-page website for Healing Massage. Built with HTML, CSS, JavaScript and Supabase, ready for GitHub + Cloudflare Pages.

## 1. Open in Visual Studio Code
1. Extract `healing-massage.zip`.
2. Open the `healing-massage` folder in Visual Studio Code.
3. Open `config.js` and add your Supabase Project URL and Publishable (or legacy anon) key.
4. Do not use the `service_role` or secret key in `config.js`.

## 2. Set up Supabase booking storage
1. Open your Supabase project.
2. Go to **SQL Editor**.
3. Open `supabase/schema.sql`, copy all SQL and run it.
4. In Supabase > Project Settings > API, copy the Project URL and Publishable key (or anon key).
5. Paste those two public values into `config.js`.

The booking form will insert appointment requests into the `bookings` table. Public users can insert requests but cannot read, update or delete booking records. The site also provides WhatsApp fallback when Supabase is not configured.

## 3. Test locally
Use the VS Code **Live Server** extension, then click **Go Live**. Test the mobile layout by opening browser developer tools and switching to a phone-sized viewport.

## 4. Publish with GitHub + Cloudflare Pages
1. Create a GitHub repository named `healing-massage`.
2. Upload/push all files and folders in this project to the repository root.
3. In Cloudflare Dashboard, open **Workers & Pages** > **Create** > **Pages** > **Connect to Git**.
4. Select the `healing-massage` repository.
5. Framework preset: **None**. Build command: leave blank. Build output directory: `/`.
6. Deploy. Cloudflare will publish the static website and automatically redeploy when you push later commits.

## 5. Where to view bookings
Supabase Dashboard > Table Editor > `bookings`. New requests appear with status `pending`.

## Before going live
- Confirm the business phone number, address and all prices.
- Replace the sample About copy with the owner's approved business description.
- Confirm the treatments, especially any treatment-specific suitability and safety information.
- Add a privacy policy and terms if collecting customer information for a live business.
- Configure a custom domain in Cloudflare if desired.

## Notes
- Prices are shown in AUD.
- eGift Card enquiries currently open WhatsApp with the selected value; this starter does not process payments or issue digital vouchers automatically.
- Book Now creates a booking request, not a confirmed appointment. The business must contact the customer to confirm availability.
- The project uses no paid APIs. Google Fonts and the Unsplash image URLs are external resources.


## Brand logo and image credits
- The official Healing Massage logo is stored locally at `assets/healing-massage-logo.webp` and is used in the header and footer.
- Website photography is embedded from Unsplash image CDN links. The selected source pages identify the relevant photos as free to use under the Unsplash License: [Jakub Klucký – massage room](https://unsplash.com/photos/a-massage-room-is-clean-and-ready-for-a-session-oAvwAKFiU7Q), [Toa Heftiba – back massage](https://unsplash.com/photos/person-massaging-the-back-of-a-woman-hBLf2nvp-Yc), [Jakub Klucký – hot stones](https://unsplash.com/photos/hot-stones-rest-on-a-persons-back-uWiQaLrQDMM), [Jakub Klucký – massage treatment](https://unsplash.com/photos/massage-therapist-giving-a-back-massage-7yeqemd-p90), [Mediamodifier – spa candles and towel](https://unsplash.com/photos/reed-diffuser-with-candles-and-towel-W7AyAs7azHc), and [Mailchimp – spa products](https://unsplash.com/photos/spa-products-and-flowers-on-a-peach-background-GR3FvlSetZE).
- Photos load from the internet, so the visitor's device needs an internet connection to display them.
