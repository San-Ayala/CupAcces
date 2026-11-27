import {useEffect} from "react"

function Efecto(){
    useEffect(()=>{
        alert("El componente se ha cargado")
    },[])
    return(
        <div>
            <h1>Hook UseEffect</h1>
        </div>
    )
}


export default Efecto