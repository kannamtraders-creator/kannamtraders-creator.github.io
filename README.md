# Kannam Traders website

Product catalogue of Kannam Traders, Chennimalai bedsheet manufacturer. Orders on WhatsApp 84893 21217.

Products are managed on the owner page, `/admin.html`: categories, varieties inside each category, and photos (designs) inside each variety, each with an In stock / Out of stock button.

The data is in the Supabase project `kannam-traders` (tables `categories`, `products`, `designs`; photos in the `product-photos` bucket). Everyone can read; only the owner sign-in can change anything.

If the database cannot be reached, the site shows the product list built into `index.html`.
