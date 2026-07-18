/**
 * UI Module - Handles index.html page interactions
 * Currently responsible for light/dark theme toggling.
 * (Leaderboard/Settings buttons are plain links to their own pages.)
 */

document.addEventListener('DOMContentLoaded', () => {
    const themeToggleBtn = document.getElementById('themeToggle');
    const themeIcon = themeToggleBtn ? themeToggleBtn.querySelector('.theme-icon') : null;

    function applyTheme(theme) {
        document.body.classList.toggle('dark-theme', theme === 'dark');
        document.body.classList.toggle('light-theme', theme !== 'dark');
        if (themeIcon) {
            themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
        }
    }

    // Load saved theme (falls back to light)
    const savedTheme = localStorage.getItem('mcg_theme') || 'light';
    applyTheme(savedTheme);

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const isDark = document.body.classList.contains('dark-theme');
            const newTheme = isDark ? 'light' : 'dark';
            localStorage.setItem('mcg_theme', newTheme);
            applyTheme(newTheme);
        });
    }
});
