# Cloud Catalog

## Port 8080 locally vs Vercel

Locally, the app runs on port 8080 because the code uses process.env.PORT || 8080. No PORT variable exists on my laptop, so the fallback applies, and I visit http://localhost:8080. On Vercel, there is no fixed port. Vercel runs the Express app as a serverless function and handles incoming traffic itself, so the platform decides how requests reach the code. The app also reads process.env.PORT, which keeps it compatible with cloud platforms that assign a port at runtime. Users never see a port; they simply open the HTTPS URL, which uses the standard port 443. Same code works in both places.