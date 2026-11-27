import { useEffect, useState } from "react";

function Hook() {
    const [contador, setContador] = useState(0);

    useEffect(() => {
        alert("el contador cambio", contador);
    }, [contador]);

    return (
        <div>
            <h1>{contador}</h1>
            <button onClick={() => setContador(contador + 1)}></button>
        </div>
    );
}

export default Hook;  