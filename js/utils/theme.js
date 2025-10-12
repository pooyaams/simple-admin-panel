const themeToggleBtn = document.querySelector('#themeToggleBtn');

window.addEventListener('load', () => {

    let theme = localStorage.getItem('theme') || 'dark';
    changeTheme(theme);

    themeToggleBtn?.addEventListener('click', () => {
        theme = localStorage.getItem('theme');

        if (theme === 'dark') {
            changeTheme('light');
        }else {
            changeTheme('dark');
        }
    });

});

const changeTheme = (theme) => {
    if (theme === 'dark') {
        document.documentElement.classList.add('dark');
    }else if (theme === 'light') {
        document.documentElement.classList.remove('dark');
    }

    localStorage.setItem('theme', theme);
}