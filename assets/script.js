function togglemode() {
  const html = document.documentElement
  html.classList.toggle("light")

  const img = document.querySelector('#profile img')

  if (html.classList.contains('light')) {
  img.setAttribute('src', './assets/Image-light-mode.jpg')
  } else {
    img.setAttribute('src', './assets/1721927939112.jpg')
  } 

}