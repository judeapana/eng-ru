# English Campus front-end

A complete responsive front-end prototype based on the supplied English Campus requirements document.

## Open the website

Open `index.html` directly in a browser, or run a local server from this folder:

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## Included screens

- Public homepage, course catalogue, filtering and bilingual search
- Course details, lesson outline and free-preview state
- Persistent browser cart/study list and checkout/account creation
- Login, registration, passwordless/OTP entry points and password-strength feedback
- Student dashboard, dedicated enrolled-course and certificate pages, notifications and learning progress
- Separate profile view and profile-update/security pages
- Transaction history, receipts, support-ticket workflow and help centre
- Payment-success and payment-failure result screens
- Full Privacy Policy and Terms and Conditions pages
- Forgot-password, OTP reset-password, email-verification and verification-success screens
- Full student notification inbox with mark-read and delete interactions
- Certificate library, printable sample certificate and course-completion confetti celebration
- Printable payment receipt and detailed order-summary preview
- Centralized English Campus CSS palette using `--ec-*` brand, status, text, surface and tone tokens
- Landing-page trust indicators, instructor profiles, learner reviews and video-testimonial gallery
- Course rating distribution, verified student reviews and reusable interactive rating popup
- Responsive desktop, tablet and mobile layouts across all 27 screens
- Mobile student portal with persistent bottom navigation, an accessible off-canvas menu, safe-area spacing and touch-friendly controls
- State-aware mobile account menus: guest login/register actions and signed-in profile avatars, dashboard links and sign-out handling
- Persistent compact EN/RU language switch in every mobile header and document-preview toolbar
- Small-screen treatments for course cards, notifications, tables, checkout, legal pages, modals, certificates and receipt previews
- Responsive course catalogue with a tablet filter drawer, mobile filter bottom sheet, live filter counts and working sort controls
- Enrolled-course learning workspace with dynamic course details, lesson player, curriculum, resources, assignments and announcements
- Support-ticket conversation screen with message history, attachments, ticket context and an interactive reply composer
- Five original, compressed WebP campaign illustrations created for the site
- Scroll reveals, image parallax, course-card tilt, animated marquee, floating achievement cards and page progress feedback
- A `prefers-reduced-motion` accessibility fallback for visitors who disable motion

## Demonstration behaviour

Language and cart selections are saved with browser local storage. Search, catalogue filters, tabs, preview modal, password strength and form feedback work in the browser. Payments, email, Google Classroom, authentication, file uploads, certificates and other server/API operations are represented as UI states and require backend integration for production use.
