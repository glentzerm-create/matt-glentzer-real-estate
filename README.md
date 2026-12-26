# Matt Glentzer | Real Estate On Demand, LLC

Public website for Matt Glentzer (`#GoWithGlentzer`), a solo real estate agent with RE/MAX Evolve, operating as Real Estate On Demand, LLC in Jay, Randolph, and Delaware counties in East Central Indiana.

## Pages

- `/` Home
- `/contact` Inquiry form with optional SMS consent
- `/privacy-policy` Privacy Policy, including A2P 10DLC SMS disclosures
- `/terms` Terms of Use and SMS Messaging Terms

## Contact form

`POST /api/contact` validates the inquiry, stores it, and returns a confirmation. If `FUB_PERSONAL_API_KEY` is set, the inquiry is also forwarded to Follow Up Boss. If the key is not set, the form still succeeds.

## Local development

```bash
npm install
env -u DATABASE_URL npm run dev
```

Open [http://localhost:3000](http://localhost:3000).
