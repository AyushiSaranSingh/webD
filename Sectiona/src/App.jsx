import { Route, Routes } from "react-router-dom"
import FormHandling from "./components/FormHandling"
import HomePage from "./components/HomePage"
import Counter from "./components/Counter"
import Table from "./components/Table"
import Header from "./components/Header"
//import Footer from "./components/Footer"
import Error from "./components/Error"
import Language from "c:/Users/toayu/OneDrive/Desktop/webD/Sectiona/src/components/language"
import UseEffectInfo from "./components/UseEffectInfo"
import UseContextInfo from "./components/UseContextInfo"
import UseReducerInfo from "./components/UseReducerInfo"
import UseMemoInfo from "./components/UseMemoInfo"
import UseCallbackInfo from "./components/UseCallbackInfo"

const App = () => {
 
  return (
    <div className='container'>
      <Header/>
      <Routes>
        <Route path="/" element={<HomePage/>} />
        <Route path="/counter" element={<Counter count={4}/>} />
        <Route path="/form" element={<FormHandling/>} />
        <Route path="/table" element={<Table n={6} />} />
        <Route path="/table/:num" element={<Table />} />
        <Route path="/query" element={<Language/>} />
        <Route path="*" element={<Error/>} />
      </Routes>
      <Footer/>
    </div>
  )
}

export default App