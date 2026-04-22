import { useState } from 'react'
import InventoryForm from "./components/InventoryForm";
import InventoryList from "./components/InventoryList";

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>E-Inventory Masjid</h1>
      <InventoryForm />
      <InventoryList />
    </>
  )
}

export default App
