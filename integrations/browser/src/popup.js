import { convert } from './convert.js'

const form = document.querySelector('form')
const field = document.querySelector('#url')
const output = document.querySelector('#link')
const message = document.querySelector('#message')
const button = document.querySelector('button')

// The context menu passes on text it couldn't turn into a link
field.value = new URLSearchParams(location.search).get('url') ?? ''

let mode = 'auto'
let result

function update() {
    result = convert(field.value, { auto: mode === 'auto' })
    output.textContent = result.link ?? (result.error ? '' : 'Your link appears here')
    output.classList.toggle('live', Boolean(result.link))
    message.textContent = result.message
    message.classList.toggle('error', Boolean(result.error))
    field.setAttribute('aria-invalid', Boolean(result.error))
    // Website links always ask first
    form.mode.value = result.web ? 'manual' : mode
    form.mode.forEach(radio => { radio.disabled = Boolean(result.web) })
    button.disabled = !result.link
    button.textContent = 'Copy link'
}

form.addEventListener('input', event => {
    if (event.target !== field) mode = event.target.value
    update()
})
form.addEventListener('submit', async event => {
    event.preventDefault()
    if (!result.link) return
    await navigator.clipboard.writeText(result.link)
    button.textContent = 'Copied'
    message.textContent = 'Copied. Paste it anywhere: Notion, a README, an email.'
})

update()
