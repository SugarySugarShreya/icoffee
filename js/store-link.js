/* =========================================================
   ICOFFEE STORE LINK — CMS CONNECTED
========================================================= */

var ICOFFEE_STORE_URL = "https://store.indusviva.com/?id=1136006&token=MTEzNjAwNi8xNzExMDM0Nzg=";

document.addEventListener('DOMContentLoaded', async function () {

    let storeUrl = ICOFFEE_STORE_URL;

    try {
        const response = await fetch('/content/site.json');

        if (!response.ok) throw new Error('CMS data unavailable');

        const data = await response.json();

        if (
            data.storeSettings?.url &&
            data.storeSettings.url.startsWith('https://')
        ) {
            storeUrl = data.storeSettings.url;
        }

    } catch (error) {
        console.warn('Using default store URL:', error);
    }

    document.querySelectorAll('[data-store-link]').forEach(function (el) {
        el.href = storeUrl;
    });

});
