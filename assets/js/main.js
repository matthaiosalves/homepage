const themeButton = document.getElementById('theme-button')
const root = document.documentElement

// O tema inicial é aplicado por um script no <head>, para a página não piscar.
const paintThemeButton = () => {
    const dark = root.classList.contains('dark-theme')
    themeButton.firstElementChild.className = dark ? 'ri-sun-line' : 'ri-moon-line'
    themeButton.setAttribute('aria-label', dark ? 'Usar tema claro' : 'Usar tema escuro')
}

themeButton.addEventListener('click', () => {
    const dark = root.classList.toggle('dark-theme')
    localStorage.setItem('selected-theme', dark ? 'dark' : 'light')
    paintThemeButton()
})

paintThemeButton()
