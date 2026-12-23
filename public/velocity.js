// The alternating angle errors (±0.001 rad) give a difference of ±0.002 rad.
const interval = document.querySelector('#interval')
function updateVelocity() {
  const dt = Number(interval.value)
  const error = 0.002 / (dt / 1000)
  document.querySelector('#period').value = dt + ' ms'
  document.querySelector('#bounds').value = (0.5 - error).toFixed(2) + ' 至 ' + (0.5 + error).toFixed(2)
  const points = Array.from({ length: 12 }, (_, i) =>
    [46 + i * 38, 94 + (i % 2 ? 1 : -1) * error * 128].join(',')
  )
  document.querySelector('#measured').setAttribute('points', points.join(' '))
}
interval.addEventListener('input', updateVelocity)
updateVelocity()
