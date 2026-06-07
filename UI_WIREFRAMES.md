# UI Design System, Wireframes & Frontend Security Architecture

This document details the typography, layout systems, color systems, UI structural wireframes, and frontend security protocols for **SymptoCare AI Pro**.

---

## 1. Design System & Design Tokens

We use a modern, professional, minimalist SaaS style inspired by Stripe, Vercel, and Linear, utilizing Tailwind CSS HSL colors.

### A. Color Palette
```css
/* Light Mode Design System */
--background: 0 0% 100%;       /* Pure White */
--foreground: 222.2 47.4% 11.2%; /* Deep Slate Black */
--primary: 221.2 83.2% 53.3%;   /* Digital Medical Blue (#2563EB) */
--primary-foreground: 210 40% 98%;
--secondary: 210 40% 96.1%;     /* Muted Cool Gray */
--secondary-foreground: 222.2 47.4% 11.2%;
--accent: 142.1 76.2% 36.3%;     /* Health Green (#16A34A) */
--accent-foreground: 355.7 100% 97.3%;
--destructive: 346.8 77.2% 49.8%; /* Coral Red */
--card: 0 0% 98%;
--border: 214.3 31.8% 91.4%;

/* Dark Mode Design System */
--background: 224 71.4% 4.1%;   /* Obsidian Black */
--foreground: 210 20% 98%;      /* Ice White text */
--primary: 217.2 91.2% 59.8%;   /* Vibrant Indigo Blue */
--primary-foreground: 222.2 47.4% 11.2%;
--secondary: 217.2 32.6% 17.5%; /* Dark Slate gray */
--secondary-foreground: 210 20% 98%;
--accent: 142.1 70.6% 45.3%;    /* Bright Emerald */
--accent-foreground: 144.9 80.4% 10%;
--destructive: 0 62.8% 30.6%;
--card: 224 71.4% 7%;
--border: 217.2 32.6% 17.5%;
```

### B. Typography
* **Primary Sans**: `Inter` (UI elements, data tables, metrics inputs)
* **Secondary Display**: `Outfit` (Headings, hero text, and statistics callouts)
* **Weights**: Regular (400), Medium (500), SemiBold (600), Bold (700)

---

## 2. Responsive Grid Rules & Viewports

We implement a fully fluid, breakpoints-based adaptive layout:

* **Desktop Viewport (`lg` / `>= 1024px`)**:
  * Fixed sidebar navigation (width: `260px`).
  * Top navigation containing search bar (Command Palette shortcut trigger), notification icons, and patient details avatar.
  * Multi-column grid (`grid-cols-3` or `grid-cols-4`) for widgets.
* **Tablet Viewport (`md` / `768px - 1023px`)**:
  * Collapsible sidebar toggled via a floating burger menu button.
  * Double-column grid (`grid-cols-2`) for patient dashboard metrics.
* **Mobile Viewport (`sm` / `< 768px`)**:
  * Off-canvas sidebar overlay.
  * Single-column stacking order for all dashboard cards.
  * Text scales dynamically for readability (using Tailwind `text-sm` and `text-xs`).

---

## 3. Accessibility Standards (WCAG 2.1 AA Compliance)

1. **Color Contrast**: All HSL ratios maintain a minimum contrast of `4.5:1` for regular text and `3:1` for large text.
2. **Keyboard Navigation**: Interactive elements (`button`, `input`, `select`, `a`) support clear active focus indicators (`focus:ring-2 focus:ring-primary focus:outline-none`).
3. **Screen Readers**: Appropriate ARIA labeling (`aria-label`, `aria-expanded`, `aria-hidden`) is embedded within interactive drawers, models, and loaders.

---

## 4. Frontend Security Architecture

* **Token Lifespans & Storage**:
  * **Access Token (JWT)**: Stored strictly in memory (React state) to prevent Cross-Site Scripting (XSS) attacks. Expires in 15 minutes.
  * **Refresh Token**: Stored in a secure, `httpOnly`, `sameSite=strict` cookie on the client browser. Automatically sent to the backend `/api/v1/auth/refresh` endpoint to obtain a new short-lived access token.
* **Route Guards**:
  * Authenticated paths verify the presence of active user states.
  * Role check matches user metadata against route requirements (`PATIENT`, `DOCTOR`, `ADMIN`). Unprivileged requests trigger automated redirects.
* **Input Protection**:
  * Sanitization of chat parameters to prevent HTML/script injections.
  * Disabling standard form fields during active submissions to mitigate double-POST actions.
