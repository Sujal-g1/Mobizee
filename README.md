# Mobizee 🚍🌱

### Smart Mobility Platform 

🌐 Live Demo: https://mobizeee.vercel.app/

---

# 📖 About Mobizee

Mobizee is a smart mobility and public transportation platform designed to make urban and semi-urban transportation more accessible, sustainable, and user-friendly.

The platform combines route planning, live transport information, digital ticketing concepts, multilingual accessibility, eco-friendly reward systems, emergency assistance tools, and transport authority analytics into a single ecosystem.

Mobizee was developed with the vision of encouraging people to use public transportation while improving convenience, safety, and transparency.

---

# ⚠️ Important Notice

This project is currently under active development and testing.

As new features are continuously being added and existing features are being improved, users may experience:

* Incomplete functionality
* Temporary bugs
* Route calculation issues
* UI inconsistencies
* Unexpected behavior after deployment updates

If you encounter any issue, please create an Issue in this repository.

### Reload Issue

In some cases, after refreshing or reloading a page, routing may not work correctly due to deployment configuration.

If this happens:

1. Return to the main application URL.
2. Navigate again using the application's menu system.

This issue is currently being worked on.

---

# 🚀 Core Features

## 📍 Smart Route Discovery

Users can search routes between available transport stations and discover possible travel paths.

### Current Network Status

* Total Stations Available: **87**
* Multiple stations are connected through various routes.
* Some stations currently have limited connectivity.
* Certain station combinations may not return a valid route.

This happens because the transport network database is still being expanded and optimized.

### Developer Note

The complete station dataset can be viewed inside the browser console during route operations.

We are continuously improving:

* Route coverage
* Station connections
* Pathfinding logic
* Transport network accuracy

Future updates will significantly improve connectivity between stations.

---

## 📲 MobMagic Card

MobMagic Card is Mobizee's vision for a completely digital travel card that eliminates the need to carry physical transport cards.

Instead of purchasing and carrying a separate smart card, users will be able to use their smartphone as their travel pass. Using NFC (Near Field Communication) technology, passengers can simply tap their phone on the station terminal while entering and exiting a station.

### How It Will Work

* Tap-In at the starting station
* Travel normally through the network
* Tap-Out at the destination station
* Fare is automatically calculated based on the journey
* Amount is deducted directly from the user's Mobizee Wallet

### Key Benefits

* No physical card required
* No need to carry extra travel passes
* Faster station entry and exit
* Linked directly to the user's wallet
* Works even without an internet connection
* No need to unlock or turn on the phone for every transaction
* Secure and convenient travel experience

### Current Status

This feature is currently under development and is not available in the web application.

Since NFC-based transit functionality requires mobile device hardware support and deeper operating system integration, it is being developed for the upcoming mobile application version of Mobizee.

Our goal is to provide a seamless tap-and-travel experience similar to modern metro and transit systems while removing the dependency on physical smart cards.


# 💳 Digital Wallet System

Mobizee includes a built-in wallet interface that demonstrates how digital payments can be integrated into public transportation.

Users can:

* View wallet balance
* Add funds (simulation)
* Use balance for travel operations
* Manage transportation expenses

### Important

No real payment gateway is currently integrated.

This wallet is purely a demonstration feature used to showcase future payment workflows.

The application does NOT process:

* Real payments
* UPI transactions
* Debit card payments
* Credit card payments
* Banking transactions

Future versions may include:

* UPI Integration
* Payment Gateway Support
* Recharge System
* Transaction History

---

# ⭐ Green Points Reward System

Mobizee encourages environmentally responsible transportation choices.

Users earn Green Points for supporting sustainable mobility practices.

Potential future use cases:

* Reward redemption
* Discounts
* Loyalty programs
* Eco-travel achievements
* Sustainable travel rankings

This feature promotes awareness about reducing carbon emissions through shared transportation.

---

# 🌐 Multi-Language Support

To improve accessibility, Mobizee supports multiple languages.

Currently Supported:

* English
* Hindi
* Punjabi

This allows users from different backgrounds to interact with the platform comfortably.

Future plans include support for additional Indian regional languages.

---

# 🚨 Emergency Panic System

Safety is a key objective of Mobizee.

The Panic Button feature provides quick emergency access for users during travel situations.

Possible use cases include:

* Emergency assistance
* Safety reporting
* Rapid support navigation

The feature is designed to enhance passenger confidence while traveling.

---

# 👤 User Management System

Mobizee includes user account functionality with:

* User registration
* Login system
* Profile management
* Dynamic user information display

The system is designed to create a personalized transportation experience.

---

# 📱 Responsive User Interface

The application is fully responsive and optimized for:

* Mobile devices
* Tablets
* Laptops
* Desktop systems

Features include:

* Mobile navigation drawer
* Responsive layouts
* Smooth transitions
* Modern user experience

---

# 📍 Live Location Features

Mobizee utilizes location services to improve user convenience.

Capabilities include:

* GPS location access
* Reverse geocoding
* Location-aware transportation services
* Nearby transport assistance

---

# 🏢 Transport Authority Dashboard

Mobizee also includes a dedicated dashboard for transport authorities and administrators.

The dashboard allows authorities to:

* Monitor transportation data
* View route information
* Analyze station activity
* Observe network usage
* Manage transportation insights

This administrative interface demonstrates how public transport departments can leverage data-driven decision making.

---

# 🎯 Project Objectives

Mobizee aims to:

* Promote sustainable transportation
* Improve commuter accessibility
* Enhance passenger safety
* Simplify route planning
* Encourage public transport adoption
* Support smart city initiatives
* Provide a scalable mobility platform

---

# 🛠️ Technology Stack

### Frontend

* React.js
* Tailwind CSS
* React Router

### Internationalization

* react-i18next

### Maps & Location Services

* Browser Geolocation API
* OpenStreetMap
* Nominatim Reverse Geocoding

### UI Libraries

* React Icons
* Lucide React

### Backend & Utilities

* Node.js
* Express.js
* MongoDB
* Mongoose
* Nodemailer
* bcryptjs

---

# 📦 Installation

Clone the repository:

```bash
git clone <repository-url>
```

Install dependencies:

```bash
npm install
```

Additional packages used:

```bash
npm install bcryptjs

npm install qrcode.react

npm install nodemailer mongoose express dotenv

npm install canvas-confetti
```

Start the development server:

```bash
npm run dev
```

---

# 🔮 Future Enhancements

Planned improvements include:

* Real payment gateway integration
* UPI recharge system
* QR-based ticketing
* Real-time vehicle tracking
* Expanded station network
* AI-powered route recommendations
* Smart congestion analysis
* Carbon footprint tracking
* Digital travel passes
* Authority analytics improvements
* Smart city integration

---

# 🤝 Contributing

Contributions, suggestions, and feedback are welcome.

If you find bugs or have feature requests, please open an Issue or submit a Pull Request.

---

# 📜 License

This project is intended for educational, research, and demonstration purposes.

---

### Made with ❤️ for Smarter, Safer, and Greener Mobility

### Mobizee 🚍🌱
