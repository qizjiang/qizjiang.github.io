const menu = document.querySelector('#menu')
const nav = document.querySelector('#nav')
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open))
  nav.classList.toggle('open', open)
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')))
document.addEventListener('click', (ev) => {
  if (!menu.contains(ev.target)) setMenu(false)
})

const root = document.documentElement
const theme = document.querySelector('#theme')
function themeLabel() {
  theme.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'))
}
themeLabel()
theme.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'
  themeLabel()
  try { localStorage.setItem('dieofao-theme', root.dataset.theme) } catch {}
})

const dialog = document.querySelector('#search')
const input = dialog.querySelector('input')
const results = [...dialog.querySelectorAll('a')]
function search() {
  const terms = input.value.toLowerCase().trim().split(/\s+/)
  for (const result of results) {
    const text = (result.textContent + ' ' + result.dataset.keywords).toLowerCase()
    result.hidden = !terms.every(term => text.includes(term))
  }
  dialog.querySelector('[role="status"]').hidden = results.some(item => !item.hidden)
}
function openSearch() {
  setMenu(false)
  input.value = ''
  search()
  dialog.showModal()
  input.focus()
}
document.querySelector('#search-open').addEventListener('click', openSearch)
document.querySelector('#search-close').addEventListener('click', () => dialog.close())
dialog.addEventListener('click', ev => {
  const result = ev.target.closest('a')
  if (result?.hash && result.pathname === location.pathname) {
    document.querySelector('[data-filter=""]')?.click()
  }
  if (ev.target === dialog || result) dialog.close()
})
input.addEventListener('input', search)
document.addEventListener('keydown', ev => {
  if (ev.key === 'Escape') setMenu(false)
  if (!dialog.open && (ev.key === '/' || ((ev.metaKey || ev.ctrlKey) && ev.key === 'k'))) {
    if (ev.target.matches('input, textarea, [contenteditable]')) return
    ev.preventDefault()
    openSearch()
  } else if (dialog.open && ['Enter', 'ArrowUp', 'ArrowDown'].includes(ev.key)) {
    const visible = results.filter(item => !item.hidden)
    if (!visible.length) return
    if (ev.key === 'Enter') {
      if (ev.target === input) visible[0].click()
      return
    }
    ev.preventDefault()
    const options = [input, ...visible]
    const index = options.indexOf(document.activeElement)
    options[(index + (ev.key === 'ArrowDown' ? 1 : -1) + options.length) % options.length].focus()
  }
})

// The homepage switches between collections. Archive pages filter by topic.
for (const section of document.querySelectorAll('[data-library]')) {
  const buttons = section.querySelectorAll('[data-filter]')
  const cards = section.querySelectorAll('[data-topics]')
  const limit = Number(section.dataset.limit) || Infinity
  function display(key, maximum = limit) {
    let count = 0
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.dataset.filter === key))
    }
    for (const card of cards) {
      const match = !key || JSON.parse(card.dataset.topics).includes(key)
      card.hidden = !match || ++count > maximum
    }
    const more = section.querySelector('.more')
    if (more) more.hidden = count <= maximum
  }
  for (const button of buttons) button.addEventListener('click', () => display(button.dataset.filter))
  section.querySelector('.more')?.addEventListener('click', () => {
    display(section.querySelector('[aria-pressed="true"]')?.dataset.filter, Infinity)
  })
}
