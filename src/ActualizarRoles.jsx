
import { useParams } from "react-router-dom"
import { useState } from "react"
import { useNavigate } from "react-router-dom"

function ActualizarRoles(){

    const [nombre, setNombre] = useState("")
    const [descripcion, setDescripcion] = useState("")
    const [id_usuario, setIdUsuario] = useState("")

    let {id} = useParams()
    let navigate=useNavigate()

    async function actualizar(){
        if(nombre === "" || descripcion === "" || id_usuario === ""){
            alert("Complete todos los campos")
            return
        }

        try {
            let respuesta = await fetch("http://localhost:3000/api/roles/" + id, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    nombre: nombre,
                    descripcion: descripcion,
                    usuario_id: Number(id_usuario)
                })
            })

            let res = await respuesta.json()
            alert(res.mensaje)
            navigate("/rol")

        } catch(error){
            console.log("Error al actualizar:", error)
        }
    }

    return(
        <div>
            <h1>Actualizar Rol</h1>

            <div>
                <input
                    type="text"
                    placeholder="escriba nombre"
                    onChange={(e) => setNombre(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="escriba descripcion"
                    onChange={(e) => setDescripcion(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="escriba id_usuario"
                    onChange={(e) => setIdUsuario(e.target.value)}
                />

                <button onClick={actualizar}>
                    guardar
                </button>
            </div>
        </div>
    )
}

export default ActualizarRoles
