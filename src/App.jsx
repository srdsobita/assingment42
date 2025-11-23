
import './App.css'
import Button from './components/Button'
import Heading from './components/Heading'
import Menubar from './components/Menubar'
import Pline from './components/Pline'
import Image from './components/Image'
import main from './assets/main.png'

function App() {

  return (
   <>
<Menubar />
<Button  btntext ={"Support"}/>
<Button btntext ={"Login"}/>
<Button btntext ={"Demo"}/>
<Heading text={"Captivate & Convert"}/>
<Pline text={"A webinar platform designed for marketers to host jaw-dropping experiences that drive revenue."}/>
<Button btntext ={"Demo"}/>
<Button btntext ={"How it works"}/>
<Image imgSrc={main }/>

 
  </>
  )
}
export default App







