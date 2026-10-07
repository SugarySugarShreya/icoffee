/* =========================================================
   MEDICAL DISCLAIMER GATE
   Shows once per browser session. The visitor must tick the
   confirmation checkbox before "I Accept & Continue" unlocks.
   Accepting stores a sessionStorage flag so the gate will not
   reappear while browsing between pages in the same visit.
========================================================= */
(function () {
    var STORAGE_KEY = 'icoffeeMedicalDisclaimerAccepted';

    var POPUP_KEY = 'icoffeeAuthenticityShown';

    function showAuthenticityPopup() {
        try {
            if (sessionStorage.getItem(POPUP_KEY) === 'true') return;
            sessionStorage.setItem(POPUP_KEY, 'true');
        } catch (e) { /* ignore storage errors */ }

        var scripts = document.getElementsByTagName('script');
        var base = '';
        for (var i = 0; i < scripts.length; i++) {
            var src = scripts[i].getAttribute('src') || '';
            if (src.indexOf('js/disclaimer.js') !== -1) {
                base = src.replace('js/disclaimer.js', '');
                break;
            }
        }

        var popup = document.createElement('div');
        popup.className = 'authenticity-popup';
        popup.setAttribute('role', 'dialog');
        popup.setAttribute('aria-modal', 'true');
        popup.setAttribute('aria-label', 'Product Authenticity Notice');
        popup.innerHTML = '<img src="' + base + 'assets/images/authenticity-notice.webp" ' +
            'alt="IndusViva Product Authenticity Notice: buy only from authorized sources" width="1113" height="752">' +
            '<button type="button" class="authenticity-popup-close" aria-label="Close">&times;</button>' +
            '<div class="authenticity-popup-hint">Click anywhere to close</div>';

        function close() {
            document.removeEventListener('keydown', onKey);
            popup.classList.add('authenticity-popup--closing');
            document.body.classList.remove('disclaimer-lock');
            setTimeout(function () {
                popup.parentNode && popup.parentNode.removeChild(popup);
            }, 480);
        }
        function onKey(e) { if (e.key === 'Escape') close(); }

        popup.addEventListener('click', close);
        document.addEventListener('keydown', onKey);
        document.body.classList.add('disclaimer-lock');
        document.body.appendChild(popup);
        // next frame -> triggers the smooth fade / zoom-in transition
        requestAnimationFrame(function () {
            requestAnimationFrame(function () { popup.classList.add('authenticity-popup--visible'); });
        });
    }

    document.addEventListener('DOMContentLoaded', function () {
        var gate = document.getElementById('disclaimerGate');
        if (!gate) return;

        var alreadyAccepted = false;
        try {
            alreadyAccepted = sessionStorage.getItem(STORAGE_KEY) === 'true';
        } catch (e) {
            alreadyAccepted = false;
        }

        if (alreadyAccepted) {
            gate.parentNode && gate.parentNode.removeChild(gate);
            return;
        }

        document.body.classList.add('disclaimer-lock');

        var checkbox = document.getElementById('disclaimerCheckbox');
        var acceptBtn = document.getElementById('disclaimerAccept');

        if (checkbox && acceptBtn) {
            checkbox.addEventListener('change', function () {
                acceptBtn.disabled = !checkbox.checked;
            });

            acceptBtn.addEventListener('click', function () {
                if (acceptBtn.disabled) return;

                try {
                    sessionStorage.setItem(STORAGE_KEY, 'true');
                } catch (e) { /* ignore storage errors */ }

                gate.classList.add('disclaimer-gate--closing');
                document.body.classList.remove('disclaimer-lock');

                setTimeout(function () {
                    gate.parentNode && gate.parentNode.removeChild(gate);
                    showAuthenticityPopup();
                }, 450);
            });
        }
    });
})();
