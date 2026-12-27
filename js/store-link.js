/* =========================================================
   ICOFFEE STORE LINK — CMS CONNECTED
   CMS URL takes priority. Existing URL is the fallback.
========================================================= */

// KEEP YOUR EXISTING ICOFFEE_STORE_URL ASSIGNMENT HERE.
// Copy the complete existing line from your old file.

document.addEventListener('DOMContentLoaded', async function () {

    let storeUrl = ICOFFEE_STORE_URL;

    try {
        const response = await fetch('/content/site.json');

        if (!response.ok) {
            throw new Error('CMS content could not be loaded');
        }

        const data = await response.json();

        if (
            data.storeSettings &&
            data.storeSettings.url &&
            data.storeSettings.url.startsWith('https://')
        ) {
            storeUrl = data.storeSettings.url;
        }

    } catch (error) {
        console.warn('Using default iCoffee store link:', error);
    }

    document.querySelectorAll('[data-store-link]').forEach(function (el) {
        el.setAttribute('href', storeUrl);
    });

});
