import { Fragment } from 'react'

const ListaItem = ({ registro, eliminarRegistro, editarRegistro }) => {
    const claseEstado = registro.estado === 'Disponible'
        ? 'estado-disponible'
        : registro.estado === 'Bajo stock'
            ? 'estado-bajo'
            : registro.estado === 'Sin stock'
                ? 'estado-sin'
                : 'estado-secundaria';

    return (
        <Fragment>
            <td>{registro.nombreMaterial}</td>
            <td>{registro.categoria}</td>
            <td>{registro.cantidad}</td>
            <td>${registro.precio}</td>
            <td>{registro.proveedor}</td>
            <td><span className={`estado ${claseEstado}`}>{registro.estado}</span></td>
            <td>
                <div className="d-flex flex-wrap justify-content-end gap-1">
                    <button className="btn btn-editar btn-sm m-1" onClick={() => editarRegistro(registro.id)}><i className="bi bi-pencil-fill"></i></button>
                    <button className="btn btn-eliminar btn-sm m-1" onClick={() => eliminarRegistro(registro.id)}><i className="bi bi-trash-fill"></i></button>
                </div>
            </td>
        </Fragment>
    );
};
export default ListaItem;