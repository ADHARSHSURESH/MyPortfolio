import React from 'react'
import Header from './components/header/Header'
import Main from './components/main/Main'
import Projects from './components/project/Projects'
import Footer from './components/footer/Footer'
import './App.css'
import Skills from './components/skills/skills'
const App = () => {
  return (
    <div>
      <Header/>
      <Main/>
      <Skills/>
      <Projects/>
      <Footer/> 
    </div>
  )
}

export default App