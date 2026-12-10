(function () {
    const root = document.documentElement;
    const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
    let override;
    function readSavedTheme() {
        try { override = localStorage.getItem('sr-theme'); } catch {}
    }
    readSavedTheme();

    function render() {
        const dark = override === 'dark' || (override !== 'light' && systemTheme.matches);
        root.dataset.theme = dark ? 'dark' : 'light';
        const button = document.getElementById('theme-btn');
        if (button) {
            button.textContent = dark ? 'LIGHT' : 'DARK';
            button.setAttribute('aria-pressed', String(dark));
        }
        const meta = document.querySelector('meta[name="theme-color"]');
        if (meta) meta.content = dark ? '#101119' : '#F5F3EC';
    }

    render();
    document.addEventListener('DOMContentLoaded', () => {
        render();
        document.getElementById('theme-btn')?.addEventListener('click', () => {
            override = root.dataset.theme === 'dark' ? 'light' : 'dark';
            try { localStorage.setItem('sr-theme', override); } catch {}
            render();
        });
    });
    systemTheme.addEventListener('change', render);
    window.addEventListener('pageshow', event => {
        if (event.persisted) {
            readSavedTheme();
            render();
        }
    });
    window.addEventListener('storage', event => {
        if (event.key === 'sr-theme') {
            override = event.newValue;
            render();
        }
    });
})();
