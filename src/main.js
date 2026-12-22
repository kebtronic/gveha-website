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

async function updateLastModifiedDate() {
  const dateElement = document.querySelector('#site-updated')

  try {
    const response = await fetch(window.location.pathname, {
      method: 'HEAD',
      cache: 'no-store',
    })

    if (!response.ok) {
      throw new Error(`The page returned HTTP ${response.status}`)
    }

    const lastModifiedHeader = response.headers.get('Last-Modified')

    if (!lastModifiedHeader) {
      throw new Error('The server did not provide a Last-Modified header')
    }

    const lastModified = new Date(lastModifiedHeader)

    if (Number.isNaN(lastModified.getTime())) {
      throw new Error('The server provided an invalid Last-Modified date')
    }

    const timeZone = 'America/Detroit'
    const dateParts = new Intl.DateTimeFormat('en-US', {
      timeZone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).formatToParts(lastModified)
    const dateValues = Object.fromEntries(dateParts.map(({ type, value }) => [type, value]))

    dateElement.dateTime = `${dateValues.year}-${dateValues.month}-${dateValues.day}`
    dateElement.textContent = new Intl.DateTimeFormat('en-US', {
      dateStyle: 'long',
      timeZone,
    }).format(lastModified)
  } catch (error) {
    dateElement.textContent = 'date unavailable'
    console.error('Unable to determine the website update date.', error)
  }
}

updateLastModifiedDate()
