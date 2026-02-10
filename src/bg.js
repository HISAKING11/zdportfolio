// Licence CC BY-NC-SA 4.0
// Attribution — You must give appropriate credit.
// Non Commercial — You may not use the material for commercial purposes.

const TUBES_CURSOR_URL =
  'https://cdn.jsdelivr.net/npm/threejs-components@0.0.19/build/cursors/tubes1.min.js'

export default async function initTubesCursor(canvas) {
  if (!canvas) {
    return () => {}
  }

  const module = await import(/* @vite-ignore */ TUBES_CURSOR_URL)
  const TubesCursor = module?.default ?? module

  const app = TubesCursor(canvas, {
    tubes: {
      colors: ['#f967fb', '#53bc28', '#6958d5'],
      lights: {
        intensity: 200,
        colors: ['#83f36e', '#fe8a2e', '#ff008a', '#60aed5'],
      },
    },
  })

  const handleClick = () => {
    const colors = randomColors(3)
    const lightsColors = randomColors(4)
    app?.tubes?.setColors(colors)
    app?.tubes?.setLightsColors(lightsColors)
  }

  document.body.addEventListener('click', handleClick)

  return () => {
    document.body.removeEventListener('click', handleClick)
    if (typeof app?.dispose === 'function') {
      app.dispose()
    }
  }
}

function randomColors(count) {
  return new Array(count)
    .fill(0)
    .map(
      () =>
        `#${Math.floor(Math.random() * 16777215)
          .toString(16)
          .padStart(6, '0')}`,
    )
}