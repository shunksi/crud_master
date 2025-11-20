import './App.css'
import {useState} from 'react';
import Navbar from "./components/Navbar.tsx"
import TableList from "./components/Tablelist.tsx"
import ModelForm from "./components/ModelForm.tsx"

type Mode = "add" | "edit";

function App() {
    const [isOpen, setIsOpen] = useState(false);
    const [modelMode, setModelMode] = useState<Mode>('add');

    const handleOpen = (mode: Mode) => {
        setModelMode(mode)
        setIsOpen(true);
    }

    const handleSubmit =  () => {
        if  (modelMode === 'add'){
            console.log("modelMode added");
        } else {
            console.log("modelMode edited");
        }
    }
  return (
    <>
        <Navbar onOpen= {() => handleOpen('add')}/>
        <TableList handleOpen={handleOpen}/>
        <ModelForm
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          mode={modelMode}
          onSubmit={handleSubmit}
        />

    </>
  )
}
export default App
