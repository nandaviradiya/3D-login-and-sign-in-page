# 3D Login & Sign Up — NexusAuth

A glassmorphism-style authentication UI with a **3D flip card**: one face for **Sign in**, the other for **Create account**. Built with plain HTML, CSS, and JavaScript—no framework required.

![HTML](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

## Features

- **3D card flip** — Toggle between login and sign-up with a smooth `rotateY` transition.
- **Mouse tilt** — The card subtly follows the cursor for a parallax-style effect (respects flipped state).
- **Animated background** — Starfield, gradient orbs, and a light grid overlay.
- **Forms** — Email/password fields, remember-me, forgot-password link (login); full name, email, password, confirm password, and terms checkbox (sign-up).
- **Password visibility** — Eye icon toggles plain text vs. masked input.
- **Social buttons** — Google, GitHub, Twitter, and Facebook placeholders on **both** login and sign-up (UI only; wire them to OAuth in your backend).
- **Responsive layout** — Adjusts for smaller screens and short viewports.

## Tech stack

| Layer | Details |
|--------|---------|
| Markup | Semantic HTML5 |
| Styles | Custom CSS (variables, flex/grid, animations, backdrop blur) |
| Scripts | Vanilla JavaScript |
| Icons | [Font Awesome 6](https://fontawesome.com/) (CDN) |
| Fonts | [Poppins](https://fonts.google.com/specimen/Poppins) (Google Fonts) |

## Getting started

1. **Clone the repository**

   ```bash
   git clone https://github.com/nandaviradiya/3D-login-and-sign-in-page.git
   cd 3D-login-and-sign-in-page
   ```

2. **Open the page**

   - Double-click `index.html`, or  
   - Serve the folder with any static server, for example:

     ```bash
     npx serve .
     ```

   An internet connection is required on first load for Google Fonts and Font Awesome.

## Project structure

```
├── index.html    # Login & sign-up markup, 3D card structure
├── style.css     # Layout, animations, themes, responsive rules
├── script.js     # Flip, tilt, password toggle, cursor trail, etc.
└── README.md
```

## Notes

- This project is **front-end only**. Form `submit` handlers do not send data to a server; connect your own API or auth provider as needed.
- Social login buttons are visual entry points—implement OAuth or your provider’s SDK separately.

## License

Use and modify freely for personal or commercial projects.

## Author

**Nandan Viradiya** — [GitHub](https://github.com/nandaviradiya)

Repository: [3D-login-and-sign-in-page](https://github.com/nandaviradiya/3D-login-and-sign-in-page)
