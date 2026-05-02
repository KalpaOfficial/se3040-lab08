import Greeting from './Greeting'
import NavBar from './NavBar'
import Footer from './Footer'
import Card from './Card'
import Button from './Button'
import Banner from './Banner'
import Testimonial from './Testimonial'

function App() {
  return (
    <div>
      <NavBar />
      <Greeting />
      <Banner />
      <div style={{ display: 'flex', flexWrap: 'wrap', padding: '20px' }}>
        <Card />
        <Card />
        <Card />
      </div>
      <div style={{ padding: '20px' }}>
        <Button label="Small Button" size="small" color="blue" />
        <Button label="Large Button" size="large" color="green" />
        <Button label="Red Button" size="small" color="red" />
      </div>
      <Testimonial />
      <Footer />
    </div>
  )
}

export default App