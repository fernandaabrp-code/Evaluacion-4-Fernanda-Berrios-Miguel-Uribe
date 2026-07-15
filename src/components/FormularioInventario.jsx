import { useEffect, useRef } from 'react'

const FormularioInventario = ({ modoEdicion, registroAEditar, guardar }) => {
    const materialRef = useRef();
    const categoriaRef = useRef();
    const cantidadRef = useRef();
    const precioRef = useRef();
    const proveedorRef = useRef();
    const estadoRef = useRef();

    useEffect(() => {
        if (registroAEditar) {
            materialRef.current.value = registroAEditar.nombreMaterial;
            categoriaRef.current.value = registroAEditar.categoria;
            cantidadRef.current.value = registroAEditar.cantidad;
            precioRef.current.value = registroAEditar.precio;
            proveedorRef.current.value = registroAEditar.proveedor;
            estadoRef.current.value = registroAEditar.estado;
        } else {
            [materialRef, categoriaRef, cantidadRef, precioRef, proveedorRef, estadoRef].forEach(ref => ref.current.value = '');
        }
    }, [registroAEditar]);

    const manejarEnvio = (e) => {
        e.preventDefault();
        guardar({
            id: registroAEditar?.id,
            nombreMaterial: materialRef.current.value,
            categoria: categoriaRef.current.value,
            cantidad: cantidadRef.current.value,
            precio: precioRef.current.value,
            proveedor: proveedorRef.current.value,
            estado: estadoRef.current.value
        });
    };

    return (
        <div className="card shadow-sm p-3 mb-4">
            <form onSubmit={manejarEnvio}>
                <div className="mb-3"><label className="form-label">Material</label><input ref={materialRef} type="text" className="form-control" /></div>
                <div className="mb-3">
                    <label className="form-label">Categoría</label>
                    <select ref={categoriaRef} className="form-select">
                        <option value="Madera">Madera</option><option value="Albañilería">Albañilería</option>
                        <option value="Aislante">Aislante</option><option value="Fijaciones">Fijaciones</option>
                    </select>
                </div>
                <div className="mb-3"><label className="form-label">Stock</label><input ref={cantidadRef} type="number" className="form-control" /></div>
                <div className="mb-3"><label className="form-label">Precio</label><input ref={precioRef} type="number" className="form-control" /></div>
                <div className="mb-3"><label className="form-label">Proveedor</label><input ref={proveedorRef} type="text" className="form-control" /></div>
                <div className="mb-3">
                    <label className="form-label">Estado</label>
                    <select ref={estadoRef} className="form-select">
                        <option value="Disponible">Disponible</option><option value="Bajo stock">Bajo stock</option><option value="Sin stock">Sin stock</option>
                    </select>
                </div>
                <button type="submit" className={`btn w-100 mb-3 ${modoEdicion ? 'btn-editar' : 'btn-contenedor'}`}>
                    <i className={`bi me-2 ${modoEdicion ? 'bi-pencil-square' : 'bi-plus-circle'}`}></i>
                    {modoEdicion ? 'Actualizar Material' : 'Agregar al Inventario'}
                </button>
            </form>
        </div>
    );
};
export default FormularioInventario;