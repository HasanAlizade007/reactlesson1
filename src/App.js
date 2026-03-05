import { useState } from "react";
import './App.css'

function App() {
  const [item, setItem] = useState(
    {
      itemName: "",
      itemPrice: "",
      itemImg: ""
    }
  )

  const [allItems, setAllItems] = useState([])
  const [searchText, setSearchText] = useState("")

  const takeItemData = (e) => {
    setItem({ ...item, [e.target.name]: e.target.value })
  }

  const addItem = () => {
    setAllItems([...allItems, item])
  }

  const orderData = () => {
    setAllItems([...allItems.sort((a, b) => a.itemPrice - b.itemPrice)])
  }

  const searchItem = (e) => {
    setSearchText(e.target.value)
  }

  // HƏM ADA, HƏM QİYMƏTƏ GÖRƏ FİLTERLƏMƏ:
  // Burada itemName böyük hərflə, itemPrice isə string-ə çevrilərək axtarılır
  let filteredItems = allItems.filter(a => 
    a.itemName.toUpperCase().includes(searchText.toUpperCase()) || 
    a.itemPrice.toString().includes(searchText)
  )

  let filteredData = filteredItems.length

  return (
    <div>
      <input onChange={takeItemData} name="itemName" type="text" placeholder="mehsulun adi" />
      <input onChange={takeItemData} name="itemPrice" type="text" placeholder="mehlsulun qiymeti" />
      <input onChange={takeItemData} name="itemImg" type="text" placeholder="mehsulun sekili" />

      <button onClick={addItem}>Elave et</button>
      <button onClick={orderData}>Sirala</button>
      <input onChange={searchItem} type="text" placeholder="Ad və ya qiymət yazın..." />
      <br />

      <div className="main">
        {
          allItems.length > 0 ?
            filteredData > 0 ?
              filteredItems.map((item, index) => (
                <div className="card" key={index}>
                  <img src={item.itemImg} alt={item.itemName} style={{ width: "100px" }} />
                  <h1>{item.itemName}</h1>
                  <h2>{item.itemPrice} AZN</h2>
                </div>
              ))
              : "melumat tapilmadi"
            : null
        }
      </div>
    </div>
  )
}

export default App