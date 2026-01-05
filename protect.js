/*
╔══════════════════════════════════════════════════════════════════════════════╗
║                            NEUROSMART INC.                                    ║
║                       CODE PROTECTION (protect.js)                            ║
║                    Optimal Performance Through Optimal Physiology             ║
║                                                                               ║
║  © 2025 NeuroSmart Inc. All Rights Reserved.                                 ║
║                                                                               ║
║  CONFIDENTIAL AND PROPRIETARY                                                ║
║  This code is the property of NeuroSmart Inc.                                ║
║  Unauthorized copying, distribution, or use is strictly prohibited.          ║
║                                                                               ║
║  Website: https://www.neurosmartinc.com                                      ║
║  Contact: info@neurosmartinc.com                                             ║
╚══════════════════════════════════════════════════════════════════════════════╝
*/

(function() {
    'use strict';

    // ===================================
    // DISABLE RIGHT-CLICK CONTEXT MENU
    // ===================================
    document.addEventListener('contextmenu', function(e) {
        e.preventDefault();
        showProtectionAlert();
        return false;
    });

    // ===================================
    // DISABLE TEXT SELECTION
    // ===================================
    document.addEventListener('selectstart', function(e) {
        e.preventDefault();
        return false;
    });

    // ===================================
    // DISABLE COPY, CUT, PASTE
    // ===================================
    document.addEventListener('copy', function(e) {
        e.preventDefault();
        showProtectionAlert();
        return false;
    });

    document.addEventListener('cut', function(e) {
        e.preventDefault();
        showProtectionAlert();
        return false;
    });

    // ===================================
    // DISABLE KEYBOARD SHORTCUTS
    // ===================================
    document.addEventListener('keydown', function(e) {
        // Disable F12 (Developer Tools)
        if (e.key === 'F12' || e.keyCode === 123) {
            e.preventDefault();
            showProtectionAlert();
            return false;
        }

        // Disable Ctrl+Shift+I (Developer Tools)
        if (e.ctrlKey && e.shiftKey && e.key === 'I') {
            e.preventDefault();
            showProtectionAlert();
            return false;
        }

        // Disable Ctrl+Shift+J (Console)
        if (e.ctrlKey && e.shiftKey && e.key === 'J') {
            e.preventDefault();
            showProtectionAlert();
            return false;
        }

        // Disable Ctrl+Shift+C (Inspect Element)
        if (e.ctrlKey && e.shiftKey && e.key === 'C') {
            e.preventDefault();
            showProtectionAlert();
            return false;
        }

        // Disable Ctrl+U (View Source)
        if (e.ctrlKey && e.key === 'u') {
            e.preventDefault();
            showProtectionAlert();
            return false;
        }

        // Disable Ctrl+S (Save Page)
        if (e.ctrlKey && e.key === 's') {
            e.preventDefault();
            showProtectionAlert();
            return false;
        }

        // Disable Ctrl+A (Select All) - Optional, might affect UX
        // Uncomment if needed:
        // if (e.ctrlKey && e.key === 'a') {
        //     e.preventDefault();
        //     return false;
        // }
    });

    // ===================================
    // DETECT DEVELOPER TOOLS
    // ===================================
    let devtoolsOpen = false;
    const threshold = 160;

    const detectDevTools = function() {
        if (window.outerWidth - window.innerWidth > threshold ||
            window.outerHeight - window.innerHeight > threshold) {
            if (!devtoolsOpen) {
                devtoolsOpen = true;
                showDevToolsWarning();
            }
        } else {
            devtoolsOpen = false;
        }
    };

    // Check every 500ms
    setInterval(detectDevTools, 500);

    // Alternative method: detect using console
    let checkStatus = false;
    const element = new Image();
    Object.defineProperty(element, 'id', {
        get: function() {
            checkStatus = true;
            showDevToolsWarning();
        }
    });

    setInterval(function() {
        checkStatus = false;
        console.log(element);
        console.clear();
    }, 1000);

    // ===================================
    // DISABLE DRAG AND DROP
    // ===================================
    document.addEventListener('dragstart', function(e) {
        e.preventDefault();
        return false;
    });

    // ===================================
    // PROTECTION ALERT MESSAGE
    // ===================================
    function showProtectionAlert() {
        // You can customize this alert or use a modal instead
        console.log('%c⚠️ CODE PROTECTION ACTIVE', 'color: #EF4444; font-size: 20px; font-weight: bold;');
        console.log('%c© 2025 NeuroSmart Inc. - All Rights Reserved', 'color: #667eea; font-size: 14px;');
        console.log('%cThis code is proprietary and confidential.', 'color: #D1D5DB; font-size: 12px;');
        console.log('%cUnauthorized access, copying, or distribution is prohibited.', 'color: #D1D5DB; font-size: 12px;');
    }

    // ===================================
    // DEVELOPER TOOLS WARNING
    // ===================================
    function showDevToolsWarning() {
        console.clear();
        console.log('%c⚠️ DEVELOPER TOOLS DETECTED', 'color: #EF4444; font-size: 24px; font-weight: bold;');
        console.log('%c━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', 'color: #667eea;');
        console.log('%c© 2025 NeuroSmart Inc. - All Rights Reserved', 'color: #667eea; font-size: 16px; font-weight: bold;');
        console.log('%c━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', 'color: #667eea;');
        console.log('%c\nCONFIDENTIAL AND PROPRIETARY', 'color: #F59E0B; font-size: 14px; font-weight: bold;');
        console.log('%c\nThis website and its source code are the exclusive property of NeuroSmart Inc.', 'color: #D1D5DB; font-size: 13px;');
        console.log('%c\nUnauthorized access, inspection, copying, modification, or distribution', 'color: #D1D5DB; font-size: 13px;');
        console.log('%cof this code is strictly prohibited and may be subject to legal action.', 'color: #D1D5DB; font-size: 13px;');
        console.log('%c\n📧 Contact: info@neurosmartinc.com', 'color: #10B981; font-size: 13px;');
        console.log('%c🌐 Website: https://www.neurosmartinc.com', 'color: #10B981; font-size: 13px;');
        console.log('%c\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', 'color: #667eea;');
        console.log('%c\nBuilt with precision and care for high-performance individuals.', 'color: #8B5CF6; font-size: 12px; font-style: italic;');
        console.log('%cBorn at Stanford. Built for those who serve.', 'color: #8B5CF6; font-size: 12px; font-style: italic;');
        console.log('%c\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n', 'color: #667eea;');
    }

    // ===================================
    // INITIAL WARNING ON PAGE LOAD
    // ===================================
    console.clear();
    showDevToolsWarning();

    // ===================================
    // DISABLE CONSOLE ACCESS (OPTIONAL)
    // ===================================
    // Uncomment to completely disable console methods
    // const noop = function() {};
    // ['log', 'debug', 'info', 'warn', 'error', 'dir', 'trace', 'assert'].forEach(function(method) {
    //     console[method] = noop;
    // });

    // ===================================
    // PREVENT IFRAMES
    // ===================================
    if (window.top !== window.self) {
        window.top.location = window.self.location;
    }

    // ===================================
    // OBFUSCATION NOTICE
    // ===================================
    window.addEventListener('load', function() {
        const protectionNotice = document.createElement('div');
        protectionNotice.style.display = 'none';
        protectionNotice.setAttribute('data-copyright', '© 2025 NeuroSmart Inc. - All Rights Reserved');
        protectionNotice.setAttribute('data-warning', 'This code is protected and proprietary');
        document.body.appendChild(protectionNotice);
    });

})();
