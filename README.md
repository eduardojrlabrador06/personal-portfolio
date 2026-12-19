# Eduardo Labrador Portfolio

## Project structure

- `index.html` — page content and semantic sections
- `css/style.css` — theme tokens, layout, components, responsive rules
- `js/main.js` — mobile navigation, video mute control, and AOS setup
- `assets/images/` — portfolio images
- `assets/videos/` — hobby video

## Run locally

Open `index.html` in a browser. Google Fonts and AOS are loaded from CDNs, so those optional enhancements need an internet connection.

## Before publishing

1. Check each social-media URL and replace it if needed.
2. Add a real favicon file and update the favicon link if you have one.
3. Confirm that every image accurately matches its alt text.
4. Consider converting the large MP4 to a smaller optimized version for faster loading.
5. Review the personal information and choose what you want publicly visible.


## Contact section setup

The Contact Me section uses a mailto-based form, so it opens the visitor's default email application with the message prepared. It does not send or store messages on a server.

Before publishing, replace `eduardojrlabrador06@gmail.com` in both:
- `index.html` — the visible email link
- `js/main.js` — the `CONTACT_EMAIL` constant

For a contact form that sends messages directly from the website without opening an email application, connect a backend endpoint or a trusted form service.
