import { useState } from "react";

const ShopingCart = () => {
    const [items, setItem] = useState([]);
    const [product, setProduct] = useState({
        id: Date.now(),
       prName: "",
       price: "",
       quantity: 1

    });

    const AddItem = ()=> {
       
        setItem(previousItem => [...previousItem, product]);
        
        

    }
    const RemoveItem = (indexRemove)=> {
        setItem(previousItem => previousItem.filter((item,index)=> index !== indexRemove))
    }
    const increaseQuantity = (id) => {
    const updatedProducts = items.map((product) =>
      product.id === id
        ? { ...product, quantity: product.quantity + 1 }
        : product
    );
    setItem(updatedProducts);
  };
    const decreaseQuantity = (id) => {
    const updatedProducts = items.map((product) =>
      product.id === id && product.quantity > 1
        ? { ...product, quantity: product.quantity - 1 }
        : product
    );
    setItem(updatedProducts);
  };
   const totalPrice = items.reduce(
    (total, product) => total + product.price * product.quantity,
    0
  );
    return (

        <>
        
          <h2>Simple Shopping Cart</h2>
          <h5>Add a product</h5>
          <input type="text" placeholder="enter product" value={product.prName} onChange={(e)=>setProduct({...product, prName: e.target.value})}></input>
          <input type="number" placeholder="enter amount" value={product.price} onChange={(e)=>setProduct({...product, price: e.target.value})}></input>
          <button onClick={AddItem}>Add to Cart</button>
         <ul>

 

  {items.map((item, index) => (
    
    <li key={index}>
         <h3>Products in Cart</h3>
      Product: {item.prName} | Price: ${item.price}
      <div>
                  Quantity:
                  <button onClick={() => decreaseQuantity(product.id)}>-</button>
                  {product.quantity}
                  <button onClick={() => increaseQuantity(product.id)}>+</button>
                </div>
      <button onClick={()=>RemoveItem(index)}>Reomve</button>
    </li>
  ))}
</ul>
          <h4>Total Price: ${totalPrice.toFixed(2)}</h4>
        </>
    )
}
export default ShopingCart;