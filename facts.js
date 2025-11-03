document.querySelector('button')
  .addEventListener('click', () => {
    const link = `https://uselessfacts.jsph.pl/random.json`
    const getAPI = async() => {
      const response = await fetch(link)
      const data = await response.json()
      const text = data.text
      document.querySelector('p').innerHTML = text
    }
    getAPI()
})
document.body.addEventListener('keydown', (event) => {
  if(event.key === 'Enter') {
    const link = `https://uselessfacts.jsph.pl/random.json`
    const getAPI = async() => {
      const response = await fetch(link)
      const data = await response.json()
      const text = data.text
      document.querySelector('p').innerHTML = text
    }
    getAPI()
  }
})