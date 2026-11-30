# Shravan Kolekar - Developer Portfolio Website

A sleek, responsive, and modern personal portfolio website built with semantic **HTML5**, modern **CSS3**, and vanilla **JavaScript**.

---

## 🌟 Features

- **Personal Information & Bio**: Highlights your background as a Frappe & ERPNext developer and Python full-stack engineer.
- **Career Journey & Experience Timeline**: Detailed timeline of your roles at **Quantbit Technologies**, **Tata Consultancy Services (TCS)**, **The Kiran Academy**, and **Mahendra Technosoft**.
- **Interactive Skills Section**: Categorized into ERP & Enterprise, Backend, Frontend, and Databases/DevOps.
- **Projects Showcase**: Highlights key implementations including ERPNext Customizations, Hotel Management System, Material Inward/Outward Dispatch, and Python REST APIs.
- **Education & Certifications**: BCA degree, HSC, SSC, and Python Full Stack certifications.
- **Contact & Send Message System**:
  - Direct message form supporting **Web3Forms** (delivers directly to `kolekarshravan31@gmail.com`).
  - Interactive **Email API Key Settings** box directly on the page to save or update your access key in one click.
  - One-click mailto fallback to open user's default email client pre-filled.
  - One-click copy email button with tooltip.
- **Dark & Light Mode**: Seamless theme switching with user preference saved in `localStorage`.
- **Responsive Mobile Navigation**: Clean hamburger menu and smooth scrolling across all devices.
- **SEO & Performance Optimized**: Modern typography, clean layout, lightweight assets.

---

## 📁 Project Structure

```text
Shravan Website/
├── index.html                   # Main single-page portfolio
├── css/
│   └── style.css                # Custom CSS styling (dark & light themes, animations)
├── js/
│   └── main.js                  # Typing animation, theme toggle, form & API handling
├── assets/
│   └── Shravan_Kolekar_Resume.pdf # Your downloadable resume/CV
└── README.md                    # Setup and hosting documentation
```

---

## 🚀 How to Test & Run Locally

### Option 1: Double Click
Simply double-click `index.html` in your file manager to open it in your web browser (Chrome, Firefox, Edge).

### Option 2: Local Python Server (Recommended)
Open your terminal in this directory and run:
```bash
python3 -m http.server 8000
```
Then visit: [http://localhost:8000](http://localhost:8000)

---

## 🔑 How to Setup Your Email API Key (Web3Forms)

The contact form is built to send messages straight to **`kolekarshravan31@gmail.com`** using **Web3Forms** (100% free, no backend required).

### Steps to get your API Key (Takes 30 seconds):
1. Go to [https://web3forms.com](https://web3forms.com) in your browser.
2. In the email field, enter:
   ```
   kolekarshravan31@gmail.com
   ```
3. Click **"Create Access Key"**.
4. Check your Gmail inbox (`kolekarshravan31@gmail.com`) for an email from Web3Forms containing your unique **Access Key** (e.g. `xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx`).
5. Open your portfolio in your browser, scroll to the **"Send Me A Message"** section, click **"Email API Key Settings"**, paste your access key into the box, and click **"Save Key"**.
   - *Alternatively*, you can paste it directly inside `index.html` on line:
     ```html
     <input type="hidden" name="access_key" id="api_access_key" value="PASTE_YOUR_KEY_HERE" />
     ```

Now whenever a visitor submits the contact form, their message will be sent directly to your Gmail inbox!

---

## 🌐 How to Host Your Website for Free

You can host this static website for **free forever** using any of these services:

### Method 1: GitHub Pages (Recommended)

1. Open your terminal in this folder (`Shravan Website`):
   ```bash
   git init
   git add .
   git commit -m "Initial commit of Shravan Kolekar portfolio"
   ```
2. Create a new repository on your GitHub account ([github.com/new](https://github.com/new)), name it `portfolio` (or `kolekarshravan.github.io`).
3. Push your code to GitHub:
   ```bash
   git remote add origin https://github.com/YOUR_GITHUB_USERNAME/portfolio.git
   git branch -M main
   git push -u origin main
   ```
4. In your GitHub repository:
   - Go to **Settings** > **Pages**.
   - Under **Build and deployment** > **Source**, choose **Deploy from a branch**.
   - Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
5. Your portfolio will be live at:
   `https://YOUR_GITHUB_USERNAME.github.io/portfolio/`

---

### Method 2: Netlify Drop (Fastest - 1 Minute, No Terminal Required)

1. Go to [https://app.netlify.com/drop](https://app.netlify.com/drop).
2. Sign in or create a free Netlify account.
3. Drag and drop the `Shravan Website` folder directly into the browser window.
4. Netlify will deploy your website instantly and give you a live URL (e.g. `https://shravan-kolekar.netlify.app`).

---

### Method 3: Vercel

1. Go to [https://vercel.com](https://vercel.com) and sign in with GitHub.
2. Click **"Add New Project"** and select your GitHub repository.
3. Click **"Deploy"**. Vercel will host your website on a fast global CDN with automatic HTTPS.

---

## 👤 Author

**Shravan Kolekar**
- Frappe & ERPNext Developer | Python Full Stack
- Email: [kolekarshravan31@gmail.com](mailto:kolekarshravan31@gmail.com)
- LinkedIn: [linkedin.com/in/shravan-kolekar-356a31241](https://www.linkedin.com/in/shravan-kolekar-356a31241)
- Location: Maharashtra, India
