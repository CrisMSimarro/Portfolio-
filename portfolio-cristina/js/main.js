// Mobile nav
const btn = document.querySelector('.nav__toggle')
const menu = document.getElementById('menu')
if (btn && menu) {
  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') === 'true'
    btn.setAttribute('aria-expanded', String(!open))
    menu.classList.toggle('is-open')
  })
}

//Experiencia / estudios
const tabs = document.querySelectorAll('[role="tab"]')
const panels = document.querySelectorAll('[role="tabpanel"]')

function activateTab(tab) {
  tabs.forEach((t) => {
    const selected = t === tab
    t.classList.toggle('is-active', selected)
    t.setAttribute('aria-selected', selected)
    const panelId = t.getAttribute('aria-controls')
    const panel = document.getElementById(panelId)
    if (panel) {
      panel.hidden = !selected
      panel.classList.toggle('is-visible', selected)
    }
  })
}

tabs.forEach((t) => {
  t.addEventListener('click', () => activateTab(t))
  t.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      const dir = e.key === 'ArrowRight' ? 1 : -1
      const list = [...tabs]
      const idx = list.indexOf(t)
      const next = list[(idx + dir + list.length) % list.length]
      next.focus()
      activateTab(next)
    }
  })
})
