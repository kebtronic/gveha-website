const menuButton = document.querySelector('.menu-toggle')
const menu = document.querySelector('#main-navigation')
const desktopLayout = window.matchMedia('(min-width: 761px)')

function setMenuOpen(isOpen) {
  menuButton.setAttribute('aria-expanded', String(isOpen))
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu')
  menu.classList.toggle('is-open', isOpen)
}

menuButton.addEventListener('click', () => {
  setMenuOpen(menuButton.getAttribute('aria-expanded') !== 'true')
})

menu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenuOpen(false))
})

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    setMenuOpen(false)
    menuButton.focus()
  }
})

desktopLayout.addEventListener('change', (event) => {
  if (event.matches) setMenuOpen(false)
})

document.documentElement.classList.add('js')
