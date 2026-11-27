
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function TablaRoles(){
    const navigate = useNavigate();

    const [rol, setRol] = useState([]);
    const [nombre, setNombre] = useState("");
    const [descripcion, setDescripcion] = useState("");
    const [usuario_id, setUsuario_id] = useState("");

    async function traerDatos(){
        try {
            let respuesta = await fetch("http://localhost:3000/api/roles");
            let datos = await respuesta.json();

            setRol(datos);
        } catch(error){
            console.error("Error al traer los datos:", error);
        }
    }

    async function guardar(){
        if(nombre === "" || descripcion === "" || usuario_id === ""){
            alert("Complete todos los campos");
            return;
        }

        try {
            let respuesta = await fetch("http://localhost:3000/api/roles", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    nombre: nombre,
                    descripcion: descripcion,
                    usuario_id: Number(usuario_id)
                })
            });

            let datos = await respuesta.json();
            alert(datos.mensaje);

            if(respuesta.ok){
                setNombre("");
                setDescripcion("");
                setUsuario_id("");
                traerDatos();
            }

        } catch(error){
            console.error("Error al guardar:", error);
        }
    }

    useEffect(() => {
        traerDatos();
    }, []);

    function llevarActualizar(id){
        navigate("/actualizarol/" + id);
    }

    async function EliminarRoles(id){
        try {
            let respuesta = await fetch("http://localhost:3000/api/roles/" + id, {
                method: "DELETE"
            });

            let msj = await respuesta.json();
            alert(msj.mensaje);

            if(respuesta.ok){
                traerDatos();
            }

        } catch(error){
            console.error("Error al eliminar:", error);
        }
    }

    return(
        <div style={{textAlign:"center"}}>
            <h1>Gestion Roles</h1>

            <input
                type="text"
                placeholder="Nombre Rol"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
            />

            <input
                type="text"
                placeholder="Descripcion Rol"
                value={descripcion}
                onChange={(e) => setDescripcion(e.target.value)}
            />

            <input
                type="number"
                placeholder="Id Usuario"
                value={usuario_id}
                onChange={(e) => setUsuario_id(e.target.value)}
            />

            <button onClick={guardar}>Guardar</button>

            <table style={{margin:"auto"}}>
                <thead>
                    <tr>
                        <th>Id</th>
                        <th>Nombre Rol</th>
                        <th>Descripcion Rol</th>
                        <th>Id Usuario</th>
                        <th>Eliminar</th>
                        <th>Actualizar</th>
                    </tr>
                </thead>

                <tbody>
                    {rol.map((item, index) => (
                        <tr key={item.id || index}>
                            <td>{item.id}</td>
                            <td>{item.nombre}</td>
                            <td>{item.descripcion}</td>
                            <td>{item.usuario_id}</td>

                            <td>
                                <button onClick={() => EliminarRoles(item.id)}>
                                    Eliminar
                                </button>
                            </td>

                            <td>
                                <button onClick={() => llevarActualizar(item.id)}>
                                    Actualizar
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default TablaRoles;
