# Secure USDA proxy
Set USDA_API_KEY in a local `.env` outside public React source code, then run `node server/usdaProxy.js`.
For Windows PowerShell:
`$env:USDA_API_KEY="your_key"; node server/usdaProxy.js`
The React app calls `/api/usda`, not the USDA key. Never commit `.env` or a real key.
