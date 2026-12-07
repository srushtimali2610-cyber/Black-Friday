import { createContext, useState } from "react";

export const AppContext = createContext();


export const AppProvider = ({children}) =>{

    const [cart, setCart] = useState([])

    

    const AddCart = (item)=>{
       setCart((prev)=>{
            let existCart = prev.find((p)=> p.id == item.id)

            if(existCart){
                return prev.map((p)=> p.id == item.id ? {...p, quantity: p.quantity+1}: p)
            }else{
               return [...prev, {...item, quantity:1}]
            }
       })
    }


    const DecreseCart  = (item) =>{
        setCart((prev)=>{
            let existCart = prev.find((p)=> p.id == item.id)

            if(existCart){
                return prev.map((p)=> p.id == item.id ? {...p, quantity: p.quantity-1}: p)
            }else{
               return prev.filter((p)=> p.id !== item.id)
            }
       })
    }

    


    return(
        <AppContext.Provider value={{cart, AddCart, DecreseCart}}>
            {children}
        </AppContext.Provider>
    )
}