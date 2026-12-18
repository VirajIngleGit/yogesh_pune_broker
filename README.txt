YOGESH INGALE — PUNE REAL ESTATE WEBSITE
=========================================

PROJECT
-------
A responsive static real-estate portfolio website with interactive property filters,
Pune locality/town/village directory, OpenStreetMap embed, and an enquiry form.

FILES
-----
index.html   Main website structure
style.css    Responsive styling and layout
script.js    Property data, location directory, filters and enquiry form

RUN LOCALLY
-----------
1. Extract the ZIP file.
2. Open the extracted folder in VS Code.
3. Open index.html in a browser, or install the VS Code "Live Server" extension.
4. Right-click index.html and choose "Open with Live Server".

IMPORTANT CUSTOMISATION
-----------------------
Open script.js and edit the CONTACT object near the top:

const CONTACT = {
  phone: "919876543210", // replace with your WhatsApp number (country code + number)
  email: "you@example.com"
};

Use your real number/email. If neither is set, the enquiry form downloads a text file
instead of sending anything.

PROPERTY LISTINGS
-----------------
The six cards are illustrative demo cards. They are NOT live/verified listings.
Replace the sample entries in the listings array in script.js with real, authorised,
verified property details before publishing. Confirm availability, price, carpet area,
ownership/authority and all claims with the relevant parties.

LOCATIONS
---------
The directory contains selected Pune city localities, PCMC areas, towns and villages
across Pune district. It is not a complete official village register. Add/remove names
in the locations array in script.js as your service coverage changes.

MAP
---
The embedded map uses OpenStreetMap and requires an internet connection.

PUBLISH FREE WITH GITHUB PAGES
------------------------------
1. Create a GitHub repository.
2. Copy all four project files into the repository root.
3. Run:
   git init
   git add .
   git commit -m "Add Yogesh Ingale real estate website"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
   git push -u origin main
4. On GitHub open Settings > Pages.
5. Select Deploy from a branch, choose main and /(root), then Save.
6. GitHub Pages will show the public website address after deployment.

DISCLAIMER
----------
This website is a portfolio/demo template, not a property portal or legal service.
Do not publish unverified listings or misleading claims. For transactions involving
projects covered by RERA, comply with applicable MahaRERA requirements. Buyers and
sellers should independently verify title, approvals, encumbrances, project details
and transaction documents with qualified professionals.
