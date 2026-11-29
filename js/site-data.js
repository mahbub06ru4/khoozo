/* Khoozo — js/site-data.js
   Content for the static site, generated once from the old data files
   (projects-data.js, assets/it/gallery.js, products.js, training.js).
   Edit here. Shop items link to the separate store at shop.khoozo.com. */
"use strict";
const KHOOZO_SHOP_URL = "https://shop.khoozo.com";
// false until shop.khoozo.com is online: product cards then open WhatsApp with the order filled in.
const KHOOZO_SHOP_LIVE = false;
const KHOOZO_WHATSAPP = "8801818120900";
const KHOOZO_PROJECTS = [
  {
    "id": "dokanbondhu",
    "icon": "fa-solid fa-cash-register",
    "title": "DokanBondhu 360 — Retail & Pharmacy POS",
    "summary": "Retail & pharmacy POS for Bangladesh — web dashboard, web POS, and an offline-first app for Android and Windows: stock, purchases, dues, VAT, profit reports, Bangla & English.",
    "desc": "A Bangladesh-first point of sale and shop management system for pharmacies, groceries, super shops, clothing, cosmetics and stationery stores — a web dashboard and web POS, plus a Flutter app for Android and Windows that runs a whole shop free and offline for months, with optional server sync and Google Drive backup. Bangla & English, light & dark.",
    "features": [
      "Barcode-first POS — boxes & cartons, weighing-scale labels, wholesale prices, line & bill discounts, VAT with BIN",
      "Works offline — sell for months with no internet, sync later; Google Drive & file backups",
      "Inventory — sizes & colours, units, batches & expiry (FEFO), purchases, suppliers and returns",
      "Daily Money Truth — sales, gross & net profit, cash vs credit (বাকি), dues and payables kept apart",
      "Reports & charts — profit by day/week/month, fast-moving items, sales by size & colour; Excel & PDF",
      "Pharmacy — medicine profiles, prescription review, expiry alerts",
      "Customers & suppliers — credit limits, dues ledger, exchanges and supplier returns",
      "Multi-branch SaaS — roles & permissions, audit log, devices, Business Coach insights"
    ],
    "tech": [
      "Laravel 13",
      "Livewire",
      "MySQL",
      "Flutter App",
      "SQLite (offline)"
    ],
    "playStore": null,
    "gallery": [
      {
        "src": "assets/it/dokanbondhu/01-web-money-truth-dashboard.jpg",
        "alt": "Dokanbondhu — Web Money Truth Dashboard"
      },
      {
        "src": "assets/it/dokanbondhu/02-web-pos.jpg",
        "alt": "Dokanbondhu — Web Pos"
      },
      {
        "src": "assets/it/dokanbondhu/03-desktop-pos-two-pane.jpg",
        "alt": "Dokanbondhu — Desktop Pos Two Pane"
      },
      {
        "src": "assets/it/dokanbondhu/04-mobile-home-profit.jpg",
        "alt": "Dokanbondhu — Mobile Home Profit"
      },
      {
        "src": "assets/it/dokanbondhu/05-mobile-sales-profit-charts.jpg",
        "alt": "Dokanbondhu — Mobile Sales Profit Charts"
      },
      {
        "src": "assets/it/dokanbondhu/06-mobile-sell-cart.jpg",
        "alt": "Dokanbondhu — Mobile Sell Cart"
      },
      {
        "src": "assets/it/dokanbondhu/07-mobile-pay-sheet.jpg",
        "alt": "Dokanbondhu — Mobile Pay Sheet"
      },
      {
        "src": "assets/it/dokanbondhu/08-mobile-vat-offer-boxes-sizes.jpg",
        "alt": "Dokanbondhu — Mobile Vat Offer Boxes Sizes"
      },
      {
        "src": "assets/it/dokanbondhu/09-mobile-purchases-and-dues.jpg",
        "alt": "Dokanbondhu — Mobile Purchases And Dues"
      },
      {
        "src": "assets/it/dokanbondhu/10-web-profit-report.jpg",
        "alt": "Dokanbondhu — Web Profit Report"
      },
      {
        "src": "assets/it/dokanbondhu/11-desktop-reports.jpg",
        "alt": "Dokanbondhu — Desktop Reports"
      },
      {
        "src": "assets/it/dokanbondhu/12-web-vat-and-scale-settings.jpg",
        "alt": "Dokanbondhu — Web Vat And Scale Settings"
      },
      {
        "src": "assets/it/dokanbondhu/13-desktop-dark-theme.jpg",
        "alt": "Dokanbondhu — Desktop Dark Theme"
      }
    ]
  },
  {
    "id": "khoozo-ota",
    "icon": "fa-solid fa-plane-departure",
    "title": "Khoozo Travel (OTA)",
    "summary": "A full online travel agency — air ticketing, hotel booking, holiday packages, visa services, and student visa assistance, with secure payments and e-tickets.",
    "desc": "A complete online travel agency platform — search, compare and book flights, hotels and holiday packages, apply for tourist and student visas, and pay securely, all from one web app and companion mobile app.",
    "features": [
      "Air ticketing — one-way, round-trip & multi-city search, fare summary and instant e-tickets",
      "Hotel booking — destination search, room selection and checkout",
      "Holiday packages — curated itineraries, customisation and build-your-own trips",
      "Visa services — requirements and processing for 23+ countries",
      "Student visa assistance — UK, US, Canada, Australia and more (CAS, I-20, SOP)",
      "Secure payments — cards, bKash, Nagad, Rocket and more",
      "My bookings — manage all flights, hotels, packages and visas in one account"
    ],
    "tech": [
      "NestJS",
      "PostgreSQL",
      "Flutter App"
    ],
    "playStore": null,
    "gallery": [
      {
        "src": "assets/it/khoozo-ota/01-home-flight-search.png",
        "alt": "Khoozo Ota — Home Flight Search"
      },
      {
        "src": "assets/it/khoozo-ota/02-home-hotel-search.png",
        "alt": "Khoozo Ota — Home Hotel Search"
      },
      {
        "src": "assets/it/khoozo-ota/03-home-holiday-search.png",
        "alt": "Khoozo Ota — Home Holiday Search"
      },
      {
        "src": "assets/it/khoozo-ota/04-home-visa-search.png",
        "alt": "Khoozo Ota — Home Visa Search"
      },
      {
        "src": "assets/it/khoozo-ota/05-international-flight-results.png",
        "alt": "Khoozo Ota — International Flight Results"
      },
      {
        "src": "assets/it/khoozo-ota/06-flight-details-fare-summary.png",
        "alt": "Khoozo Ota — Flight Details Fare Summary"
      },
      {
        "src": "assets/it/khoozo-ota/07-checkout-traveller-details.png",
        "alt": "Khoozo Ota — Checkout Traveller Details"
      },
      {
        "src": "assets/it/khoozo-ota/08-payment-gateway-card.png",
        "alt": "Khoozo Ota — Payment Gateway Card"
      },
      {
        "src": "assets/it/khoozo-ota/09-e-ticket-booking-confirmed.png",
        "alt": "Khoozo Ota — E Ticket Booking Confirmed"
      },
      {
        "src": "assets/it/khoozo-ota/10-hotel-results-coxs-bazar.png",
        "alt": "Khoozo Ota — Hotel Results Coxs Bazar"
      },
      {
        "src": "assets/it/khoozo-ota/11-hotel-checkout.png",
        "alt": "Khoozo Ota — Hotel Checkout"
      },
      {
        "src": "assets/it/khoozo-ota/12-holiday-packages.png",
        "alt": "Khoozo Ota — Holiday Packages"
      },
      {
        "src": "assets/it/khoozo-ota/13-package-dubai-itinerary-customise.png",
        "alt": "Khoozo Ota — Package Dubai Itinerary Customise"
      },
      {
        "src": "assets/it/khoozo-ota/14-build-your-own-holiday.png",
        "alt": "Khoozo Ota — Build Your Own Holiday"
      },
      {
        "src": "assets/it/khoozo-ota/15-holiday-booking-confirmed.png",
        "alt": "Khoozo Ota — Holiday Booking Confirmed"
      },
      {
        "src": "assets/it/khoozo-ota/16-visa-services-and-study-abroad.png",
        "alt": "Khoozo Ota — Visa Services And Study Abroad"
      },
      {
        "src": "assets/it/khoozo-ota/17-uae-tourist-visa.png",
        "alt": "Khoozo Ota — Uae Tourist Visa"
      },
      {
        "src": "assets/it/khoozo-ota/18-uk-student-visa-requirements.png",
        "alt": "Khoozo Ota — Uk Student Visa Requirements"
      },
      {
        "src": "assets/it/khoozo-ota/19-canada-study-permit-application.png",
        "alt": "Khoozo Ota — Canada Study Permit Application"
      },
      {
        "src": "assets/it/khoozo-ota/20-my-bookings.png",
        "alt": "Khoozo Ota — My Bookings"
      }
    ]
  },
  {
    "id": "khoozo",
    "icon": "fa-solid fa-magnifying-glass-location",
    "title": "Khoozo App",
    "summary": "A location-based marketplace where users post tasks and service requests, receive competing offers, and hire with confidence — web, admin panel, and mobile app.",
    "desc": "A location-based marketplace where users post tasks and service requests, receive competing offers, and hire with confidence — built as a web app, an admin panel, and a Flutter mobile app, with English & Bangla and light/dark themes.",
    "features": [],
    "tech": [
      "Flutter (Android & iOS)",
      "NestJS",
      "PostgreSQL",
      "Firebase push"
    ],
    "playStore": "https://play.google.com/store/apps/details?id=com.khoozo.app",
    "gallery": [
      {
        "src": "assets/it/khoozo/01-home.png",
        "alt": "Khoozo — Home"
      },
      {
        "src": "assets/it/khoozo/02-explore.png",
        "alt": "Khoozo — Explore"
      },
      {
        "src": "assets/it/khoozo/03-post-detail.png",
        "alt": "Khoozo — Post Detail"
      },
      {
        "src": "assets/it/khoozo/04-create-post.png",
        "alt": "Khoozo — Create Post"
      },
      {
        "src": "assets/it/khoozo/05-offers.png",
        "alt": "Khoozo — Offers"
      },
      {
        "src": "assets/it/khoozo/06-dark-account.png",
        "alt": "Khoozo — Dark Account"
      }
    ]
  },
  {
    "id": "dorkari",
    "icon": "fa-solid fa-mosque",
    "title": "Dorkari App",
    "summary": "A daily-essentials companion app covering local news, live weather, public holidays, religious events, Ramadan routine, and Quran — all in one place.",
    "desc": "A daily-essentials companion app covering local news, live weather, public holidays, religious events, Ramadan routine, and Quran — all in one place.",
    "features": [],
    "tech": [
      "NestJS",
      "PostgreSQL",
      "Flutter App"
    ],
    "playStore": null,
    "gallery": [
      {
        "src": "assets/it/dorkari/01-home.jpeg",
        "alt": "Dorkari — Home"
      },
      {
        "src": "assets/it/dorkari/02-holiday-calendar.jpeg",
        "alt": "Dorkari — Holiday Calendar"
      },
      {
        "src": "assets/it/dorkari/03-news.jpeg",
        "alt": "Dorkari — News"
      },
      {
        "src": "assets/it/dorkari/04-weather.jpeg",
        "alt": "Dorkari — Weather"
      },
      {
        "src": "assets/it/dorkari/05-ramadan-calendar.jpeg",
        "alt": "Dorkari — Ramadan Calendar"
      },
      {
        "src": "assets/it/dorkari/06-prayer-times.jpeg",
        "alt": "Dorkari — Prayer Times"
      },
      {
        "src": "assets/it/dorkari/07-quran-list.jpeg",
        "alt": "Dorkari — Quran List"
      },
      {
        "src": "assets/it/dorkari/08-quran-reading.jpeg",
        "alt": "Dorkari — Quran Reading"
      },
      {
        "src": "assets/it/dorkari/09-home-dark.jpeg",
        "alt": "Dorkari — Home Dark"
      },
      {
        "src": "assets/it/dorkari/10-quran-list-dark.jpeg",
        "alt": "Dorkari — Quran List Dark"
      },
      {
        "src": "assets/it/dorkari/11-settings.jpeg",
        "alt": "Dorkari — Settings"
      }
    ]
  },
  {
    "id": "office",
    "icon": "fa-solid fa-building",
    "title": "Office Management Software",
    "summary": "An all-in-one office management system — HR, attendance, payroll, task tracking, and internal approvals — with a companion mobile app for on-the-go teams.",
    "desc": "An all-in-one office management system — HR, attendance, payroll, task tracking, and internal approvals — with a companion mobile app for on-the-go teams.",
    "features": [],
    "tech": [
      "NestJS",
      "PostgreSQL",
      "Flutter App"
    ],
    "playStore": null,
    "gallery": [
      {
        "src": "assets/it/office/01-dashboard.jpg",
        "alt": "Office — Dashboard"
      },
      {
        "src": "assets/it/office/02-employees.jpg",
        "alt": "Office — Employees"
      },
      {
        "src": "assets/it/office/03-attendance.jpg",
        "alt": "Office — Attendance"
      },
      {
        "src": "assets/it/office/04-leave-requests.jpg",
        "alt": "Office — Leave Requests"
      },
      {
        "src": "assets/it/office/05-tasks.jpg",
        "alt": "Office — Tasks"
      },
      {
        "src": "assets/it/office/06-crm-leads.jpg",
        "alt": "Office — Crm Leads"
      },
      {
        "src": "assets/it/office/07-invoices.jpg",
        "alt": "Office — Invoices"
      },
      {
        "src": "assets/it/office/08-finance-reports.jpg",
        "alt": "Office — Finance Reports"
      },
      {
        "src": "assets/it/office/09-organization-branches.jpg",
        "alt": "Office — Organization Branches"
      },
      {
        "src": "assets/it/office/10-reports-catalog.jpg",
        "alt": "Office — Reports Catalog"
      }
    ]
  },
  {
    "id": "realestate-saas",
    "icon": "fa-solid fa-city",
    "title": "Real Estate SaaS",
    "summary": "A multi-tenant SaaS platform for real estate agencies — property listings, lead management, bookings, and investor reporting, with a mobile app for agents and buyers.",
    "desc": "A multi-tenant SaaS platform for real estate agencies — property listings, lead management, bookings, and investor reporting, with a mobile app for agents and buyers.",
    "features": [],
    "tech": [
      "NestJS",
      "PostgreSQL",
      "Flutter App"
    ],
    "playStore": null,
    "gallery": [
      {
        "src": "assets/it/realestate-saas/01-projects.jpg",
        "alt": "Realestate Saas — Projects"
      },
      {
        "src": "assets/it/realestate-saas/02-bookings.jpg",
        "alt": "Realestate Saas — Bookings"
      }
    ]
  },
  {
    "id": "travel-saas",
    "icon": "fa-solid fa-plane",
    "title": "Travel Agency SaaS",
    "summary": "A SaaS platform for travel agencies to manage packages, bookings, itineraries, and payments, paired with a mobile app for customers to book and track trips.",
    "desc": "A SaaS platform for travel agencies to manage packages, bookings, itineraries, and payments, paired with a mobile app for customers to book and track trips.",
    "features": [],
    "tech": [
      "NestJS",
      "PostgreSQL",
      "Flutter App"
    ],
    "playStore": null,
    "gallery": [
      {
        "src": "assets/it/travel-saas/01-visa-applications.jpg",
        "alt": "Travel Saas — Visa Applications"
      },
      {
        "src": "assets/it/travel-saas/02-dashboard-charts.jpg",
        "alt": "Travel Saas — Dashboard Charts"
      }
    ]
  },
  {
    "id": "fintrack",
    "icon": "fa-solid fa-sack-dollar",
    "title": "Fintrack",
    "summary": "A personal income & expense management app — budgets, monthly and yearly summaries, and spending insights, available on mobile and web.",
    "desc": "A personal income & expense management app — budgets, monthly and yearly summaries, and spending insights, available on mobile and web.",
    "features": [],
    "tech": [
      "NestJS",
      "PostgreSQL",
      "Flutter App"
    ],
    "playStore": null,
    "gallery": [
      {
        "src": "assets/it/fintrack/01-dashboard.jpeg",
        "alt": "Fintrack — Dashboard"
      },
      {
        "src": "assets/it/fintrack/02-monthly.jpeg",
        "alt": "Fintrack — Monthly"
      },
      {
        "src": "assets/it/fintrack/03-yearly.jpeg",
        "alt": "Fintrack — Yearly"
      },
      {
        "src": "assets/it/fintrack/04-budgets.jpeg",
        "alt": "Fintrack — Budgets"
      }
    ]
  },
  {
    "id": "multivendor-ecommerce",
    "icon": "fa-solid fa-cart-shopping",
    "title": "Multivendor E-commerce Platform",
    "summary": "A multivendor e-commerce website with a seller onboarding flow, admin panel, and companion mobile app. Full details coming soon.",
    "desc": "A multivendor e-commerce website with a seller onboarding flow, admin panel, and companion mobile app. Full details coming soon.",
    "features": [],
    "tech": [
      "NestJS",
      "PostgreSQL",
      "Flutter App"
    ],
    "playStore": null,
    "gallery": [
      {
        "src": "assets/it/ecommerce/01-website-home.jpg",
        "alt": "Ecommerce — Website Home"
      },
      {
        "src": "assets/it/ecommerce/02-website-catalog.jpg",
        "alt": "Ecommerce — Website Catalog"
      },
      {
        "src": "assets/it/ecommerce/03-website-product.jpg",
        "alt": "Ecommerce — Website Product"
      },
      {
        "src": "assets/it/ecommerce/04-website-seller-store.jpg",
        "alt": "Ecommerce — Website Seller Store"
      },
      {
        "src": "assets/it/ecommerce/05-website-checkout.jpg",
        "alt": "Ecommerce — Website Checkout"
      },
      {
        "src": "assets/it/ecommerce/06-website-my-orders.jpg",
        "alt": "Ecommerce — Website My Orders"
      },
      {
        "src": "assets/it/ecommerce/07-app-home-bangla.jpg",
        "alt": "Ecommerce — App Home Bangla"
      },
      {
        "src": "assets/it/ecommerce/08-app-home-shelves.jpg",
        "alt": "Ecommerce — App Home Shelves"
      },
      {
        "src": "assets/it/ecommerce/09-app-product.jpg",
        "alt": "Ecommerce — App Product"
      },
      {
        "src": "assets/it/ecommerce/10-app-cart-bangla.jpg",
        "alt": "Ecommerce — App Cart Bangla"
      },
      {
        "src": "assets/it/ecommerce/11-seller-earnings-payouts.jpg",
        "alt": "Ecommerce — Seller Earnings Payouts"
      },
      {
        "src": "assets/it/ecommerce/12-seller-product-review.jpg",
        "alt": "Ecommerce — Seller Product Review"
      },
      {
        "src": "assets/it/ecommerce/13-admin-vendor-documents.jpg",
        "alt": "Ecommerce — Admin Vendor Documents"
      }
    ]
  }
];
const KHOOZO_APP_SHOWCASE = [
  {
    "src": "assets/app/showcase/01-home.jpg",
    "role": "all",
    "title": "Post or find help",
    "text": "Start from home: post what you need, or browse tasks near you."
  },
  {
    "src": "assets/app/showcase/02-sign-up.jpg",
    "role": "all",
    "title": "Sign up in a minute",
    "text": "Your name, phone number and password — add your ID photo to get verified."
  },
  {
    "src": "assets/app/showcase/03-browse-as-guest.jpg",
    "role": "all",
    "title": "Browse as a guest",
    "text": "Look around without an account; sign in only when you're ready to post or offer."
  },
  {
    "src": "assets/app/showcase/04-create-post.jpg",
    "role": "req",
    "title": "Post your need",
    "text": "Pick a category, describe the task and set your budget."
  },
  {
    "src": "assets/app/showcase/05-location.jpg",
    "role": "req",
    "title": "Automatic location",
    "text": "Your area is detected automatically, or set it by hand."
  },
  {
    "src": "assets/app/showcase/06-bidding-time.jpg",
    "role": "req",
    "title": "Choose how long bids stay open",
    "text": "From 30 minutes to a full year; every post is reviewed before it goes live."
  },
  {
    "src": "assets/app/showcase/07-my-posts.jpg",
    "role": "req",
    "title": "Track your posts",
    "text": "See every post you have made and its status in one place."
  },
  {
    "src": "assets/app/showcase/08-compare-offers.jpg",
    "role": "req",
    "title": "Compare offers",
    "text": "See every offer with its price and rating side by side."
  },
  {
    "src": "assets/app/showcase/09-offer-accepted.jpg",
    "role": "req",
    "title": "Accept the best offer",
    "text": "Pick your helper with one tap and get it done."
  },
  {
    "src": "assets/app/showcase/10-safety-checklist.jpg",
    "role": "req",
    "title": "Safety first",
    "text": "A quick safety checklist before contact details are shared."
  },
  {
    "src": "assets/app/showcase/11-contact-revealed.jpg",
    "role": "req",
    "title": "Private, safe contact",
    "text": "Phone numbers stay masked; talk securely on WhatsApp."
  },
  {
    "src": "assets/app/showcase/12-rate-helper.jpg",
    "role": "req",
    "title": "Rate your helper",
    "text": "Leave a rating and review once the job is done."
  },
  {
    "src": "assets/app/showcase/13-explore.jpg",
    "role": "pro",
    "title": "Find tasks near you",
    "text": "Browse open requests by category as a service provider."
  },
  {
    "src": "assets/app/showcase/14-category.jpg",
    "role": "pro",
    "title": "Pick a category",
    "text": "Jump straight to bill pay, travel partner, home service, parcel and more."
  },
  {
    "src": "assets/app/showcase/15-search-area.jpg",
    "role": "pro",
    "title": "Search by area or keyword",
    "text": "Type a place like Uttara to see tasks posted near it."
  },
  {
    "src": "assets/app/showcase/16-filters.jpg",
    "role": "pro",
    "title": "Powerful filters",
    "text": "Sort by nearest, latest or amount, set a budget range and choose categories."
  },
  {
    "src": "assets/app/showcase/17-filter-budget.jpg",
    "role": "pro",
    "title": "Filter by budget",
    "text": "Narrow tasks down to the price range that suits you."
  },
  {
    "src": "assets/app/showcase/18-offer-to-help.jpg",
    "role": "pro",
    "title": "Offer to help",
    "text": "Read the details and send an offer before the timer runs out."
  },
  {
    "src": "assets/app/showcase/19-my-offers.jpg",
    "role": "pro",
    "title": "Manage your offers",
    "text": "Track pending offers and withdraw any time."
  },
  {
    "src": "assets/app/showcase/20-provider-reviews.jpg",
    "role": "pro",
    "title": "Build your reputation",
    "text": "Ratings and reviews show requesters why to pick you."
  },
  {
    "src": "assets/app/showcase/21-notifications.jpg",
    "role": "all",
    "title": "Instant notifications",
    "text": "Know the moment a new offer or update arrives."
  },
  {
    "src": "assets/app/showcase/22-dashboard.jpg",
    "role": "all",
    "title": "Your dashboard",
    "text": "Recent posts, their approval status and your offers — all on one screen."
  },
  {
    "src": "assets/app/showcase/23-translate-post.jpg",
    "role": "all",
    "title": "Translate any post",
    "text": "One tap turns a Bangla post into English, or English into Bangla."
  },
  {
    "src": "assets/app/showcase/24-edit-profile.jpg",
    "role": "all",
    "title": "Edit your profile",
    "text": "Update your name and details any time from your account."
  },
  {
    "src": "assets/app/showcase/25-shop-travel.jpg",
    "role": "all",
    "title": "Online Shop: Khoozo Travel",
    "text": "Subscribed sellers list services like flights, hotels and visas."
  },
  {
    "src": "assets/app/showcase/26-shop-real-estate.jpg",
    "role": "all",
    "title": "Online Shop: Khoozo Real Estate",
    "text": "Land shares and apartments, right inside the app."
  },
  {
    "src": "assets/app/showcase/27-dark-mode.jpg",
    "role": "all",
    "title": "Dark mode",
    "text": "Easy on the eyes, day or night."
  },
  {
    "src": "assets/app/showcase/28-bangla.jpg",
    "role": "all",
    "title": "English & Bangla",
    "text": "Switch the whole app between English and Bangla."
  }
];
const KHOOZO_SHOP_ITEMS = [
  {
    "id": "air-ticketing",
    "software": false,
    "icon": "fa-solid fa-plane-departure",
    "colors": [
      "#0b1f4b",
      "#2563eb"
    ],
    "cover": null,
    "title": "Air Ticketing Pro Kit",
    "tagline": "Sabre, Amadeus & Galileo — guides, cheat-sheets and a GDS practice app.",
    "price": 799,
    "originalPrice": 1500
  },
  {
    "id": "visa-processing",
    "software": false,
    "icon": "fa-solid fa-passport",
    "colors": [
      "#7f1d1d",
      "#d97706"
    ],
    "cover": null,
    "title": "Visa Processing Toolkit",
    "tagline": "Country-wise checklists, ready templates and a visa checklist app.",
    "price": 699,
    "originalPrice": 1500
  },
  {
    "id": "pharmacy",
    "software": false,
    "icon": "fa-solid fa-prescription-bottle-medical",
    "colors": [
      "#065f46",
      "#0891b2"
    ],
    "cover": null,
    "title": "Pharmacy Practice Guide",
    "tagline": "Medicine, dose and first-aid references for pharmacy staff — in Bangla.",
    "price": 799,
    "originalPrice": 1500
  },
  {
    "id": "ielts-spoken-english",
    "software": false,
    "icon": "fa-solid fa-language",
    "colors": [
      "#4c1d95",
      "#db2777"
    ],
    "cover": null,
    "title": "IELTS & Spoken English Kit",
    "tagline": "Band-7+ writing templates, speaking practice and daily spoken English.",
    "price": 999,
    "originalPrice": 2000
  },
  {
    "id": "kids-brain-booster",
    "software": false,
    "icon": "fa-solid fa-brain",
    "colors": [
      "#0f766e",
      "#84cc16"
    ],
    "cover": null,
    "title": "Kids Brain Booster",
    "tagline": "A fun offline puzzle game that grows logic, vocabulary and observation in children aged 6–12.",
    "price": 200,
    "originalPrice": 500
  },
  {
    "id": "english-booster",
    "software": false,
    "icon": "fa-solid fa-comments",
    "colors": [
      "#1e3a8a",
      "#06b6d4"
    ],
    "cover": null,
    "title": "English Booster: Spoken English & IELTS",
    "tagline": "Speak English with confidence and prepare for all four IELTS modules — fully offline.",
    "price": 499,
    "originalPrice": 1000
  },
  {
    "id": "ats-cv-vault",
    "software": false,
    "icon": "fa-solid fa-file-lines",
    "colors": [
      "#0F1E3A",
      "#1E3A5F"
    ],
    "cover": "assets/shop/ats-cv/cover.jpg",
    "title": "ATS CV & Career Success Vault",
    "tagline": "42 ready-to-use files: ATS-friendly CV templates, sample CVs, cover letters and career guides — for jobs in Bangladesh and abroad.",
    "price": 200,
    "originalPrice": 500
  },
  {
    "id": "fcommerce-business-toolkit",
    "software": false,
    "icon": "fa-solid fa-store",
    "colors": [
      "#0B3B2E",
      "#0F5132"
    ],
    "cover": "assets/shop/fc-toolkit/cover.jpg",
    "title": "F-Commerce & Small Business Toolkits",
    "tagline": "3 toolkits in one pack: an order & inventory tracker, 46 Bangla & English social media designs, and business legal & HR templates.",
    "price": 200
  },
  {
    "id": "cnf-backoffice-system",
    "software": false,
    "icon": "fa-solid fa-ship",
    "colors": [
      "#0B2545",
      "#13315C"
    ],
    "cover": "assets/shop/cnf-backoffice/cover.jpg",
    "title": "C&F Import-Export Back-Office System",
    "tagline": "A Google Sheets system for C&F agents and importers: L/C documents in one click, customs duty estimates, discrepancy checks and shipment tracking.",
    "price": 300,
    "originalPrice": 1000
  },
  {
    "id": "school-management-software",
    "software": true,
    "icon": "fa-solid fa-school",
    "colors": [
      "#312e81",
      "#0f766e"
    ],
    "cover": "assets/shop/school-management/cover.jpg",
    "title": "Khoozo School Management Software",
    "tagline": "Complete school and coaching-centre management: students, attendance, fees, exams, payroll and a guardian app — works even without internet.",
    "price": 3000,
    "originalPrice": 10000
  },
  {
    "id": "uttara-diabari-land-share",
    "software": false,
    "icon": "fa-solid fa-city",
    "colors": [
      "#0B3D3A",
      "#115E59"
    ],
    "cover": "assets/landshare/uttara-17/cover.jpg",
    "title": "Land Share & Apartment Project, Uttara Diabari",
    "tagline": "Own a share of land and a modern ~1,120 sq ft apartment in Sector 17, Uttara — walking distance from Metro Rail South Station.",
    "price": 1650000
  }
];
const KHOOZO_COURSES = [
  {
    "id": "flutter",
    "image": "assets/training/flutter.jpg",
    "title": "Flutter App Development",
    "summary": "Build and publish Android & iOS apps from a single Dart codebase.",
    "price": 12500,
    "originalPrice": 18000,
    "weeks": 12,
    "hours": 72
  },
  {
    "id": "web",
    "image": "assets/training/web.jpg",
    "title": "Full-Stack Web Development",
    "summary": "From HTML to production: React, Next.js, Node.js and databases.",
    "price": 15000,
    "originalPrice": 22000,
    "weeks": 16,
    "hours": 96
  },
  {
    "id": "visa",
    "image": "assets/training/visa.jpg",
    "title": "Visa Processing Professional",
    "summary": "Learn to prepare, file and track tourist, business, work and student visa applications.",
    "price": 3000,
    "originalPrice": 10000,
    "weeks": 4,
    "hours": 24
  },
  {
    "id": "ticketing",
    "image": "assets/training/ticketing.jpg",
    "title": "Air Ticketing with Sabre, Amadeus & Galileo",
    "summary": "Master GDS reservations, fares and ticketing for a career in airlines and travel agencies.",
    "price": 4500,
    "originalPrice": 15000,
    "weeks": 6,
    "hours": 36
  }
];

/* Customer reviews for the homepage. The section stays hidden while this
   list is empty. ONLY add real reviews (a Facebook comment, WhatsApp
   message or Google review), with the customer's permission. Example:
   { name: "Rafiul I.", rating: 5, source: "Facebook", text: "Got the files right after paying.", service: "ATS CV Vault", date: "2026-11-10" },
*/
const KHOOZO_REVIEWS = [
];
