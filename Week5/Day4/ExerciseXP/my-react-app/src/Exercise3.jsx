import heroImg from './assets/hero.png'
import './Exercise.css'

function Exercise() {
  const styleHeader = {
    color: 'white',
    backgroundColor: 'DodgerBlue',
    padding: '10px',
    fontFamily: 'Arial',
  }

  return (
    <section>
      <h1 style={styleHeader}>Styled Header</h1>
      <p className="para">This paragraph is styled with CSS.</p>
      <a href="https://react.dev/">Learn about React</a>

      <form>
        <label htmlFor="name">Name: </label>
        <input id="name" name="name" className="border" />
        <button type="submit">Submit</button>
      </form>

      <img src={heroImg} alt="React and Vite illustration" />

      <ul>
        <li>First item</li>
        <li>Second item</li>
      </ul>
    </section>
  )
}

export default Exercise
