import { Fragment, useEffect, useState } from 'react'
import { v4 as uuidv4 } from 'uuid'
import ListaItem from './components/ListaItem'
import FormularioInventario from './components/FormularioInventario'
import './App.css'

const datosIniciales = [
  { id: 1, nombreMaterial: 'Madera de pino', categoria: 'Madera', cantidad: 20, precio: 18000, proveedor: 'Proveedor A', estado: 'Disponible' },
  { id: 2, nombreMaterial: 'Cemento 42.5kg', categoria: 'Albañilería', cantidad: 50, precio: 6500, proveedor: 'Proveedor B', estado: 'Disponible' },
  { id: 3, nombreMaterial: 'Lana de vidrio 50mm', categoria: 'Aislante', cantidad: 30, precio: 8000, proveedor: 'Proveedor C', estado: 'Bajo stock' },
  { id: 4, nombreMaterial: 'Tornillos pack 1000', categoria: 'Fijaciones', cantidad: 100, precio: 12000, proveedor: 'Proveedor D', estado: 'Disponible' },
  { id: 5, nombreMaterial: 'Bloque hormigón 15x20x40', categoria: 'Albañilería', cantidad: 200, precio: 700, proveedor: 'Proveedor E', estado: 'Disponible' },
  { id: 6, nombreMaterial: 'Yeso bolsa 25kg', categoria: 'Albañilería', cantidad: 40, precio: 4200, proveedor: 'Proveedor F', estado: 'Disponible' },
  { id: 7, nombreMaterial: 'Cable eléctrico 2.5mm (rollo 100m)', categoria: 'Aislante', cantidad: 30, precio: 90000, proveedor: 'Proveedor H', estado: 'Disponible' },
  { id: 8, nombreMaterial: 'Ladrillo común', categoria: 'Albañilería', cantidad: 500, precio: 300, proveedor: 'Proveedor K', estado: 'Disponible' },
  { id: 9, nombreMaterial: 'Clavos 2" pack', categoria: 'Fijaciones', cantidad: 1000, precio: 8000, proveedor: 'Proveedor N', estado: 'Disponible' },
  { id: 10, nombreMaterial: 'Pintura látex 4L', categoria: 'Pintura', cantidad: 25, precio: 15000, proveedor: 'Proveedor O', estado: 'Disponible' },
  { id: 11, nombreMaterial: 'Pintura esmalte 1L', categoria: 'Pintura', cantidad: 15, precio: 12000, proveedor: 'Proveedor P', estado: 'Disponible' },
  { id: 12, nombreMaterial: 'Cinta aislante 10m', categoria: 'Aislante', cantidad: 50, precio: 2500, proveedor: 'Proveedor Q', estado: 'Disponible' },
  { id: 13, nombreMaterial: 'Tubo PVC 3/4" (2m)', categoria: 'Plomería', cantidad: 60, precio: 3000, proveedor: 'Proveedor R', estado: 'Disponible' },
  { id: 14, nombreMaterial: 'Tubo PVC 1" (2m)', categoria: 'Plomería', cantidad: 40, precio: 4000, proveedor: 'Proveedor S', estado: 'Disponible' },
  { id: 15, nombreMaterial: 'Llave de paso 1/2"', categoria: 'Plomería', cantidad: 30, precio: 5000, proveedor: 'Proveedor T', estado: 'Disponible' },
  { id: 16, nombreMaterial: 'Llave de paso 3/4"', categoria: 'Plomería', cantidad: 20, precio: 6000, proveedor: 'Proveedor U', estado: 'Disponible' },
  { id: 17, nombreMaterial: 'Llave de paso 1"', categoria: 'Plomería', cantidad: 10, precio: 7000, proveedor: 'Proveedor V', estado: 'Disponible' },
  { id: 18, nombreMaterial: 'Cinta métrica 5m', categoria: 'Herramientas', cantidad: 25, precio: 15000, proveedor: 'Proveedor W', estado: 'Disponible' },
    { id: 19, nombreMaterial: 'Cinta métrica 10m', categoria: 'Herramientas', cantidad: 15, precio: 25000, proveedor: 'Proveedor X', estado: 'Disponible' },
    { id: 20, nombreMaterial: 'Nivel de burbuja 60cm', categoria: 'Herramientas', cantidad: 20, precio: 30000, proveedor: 'Proveedor Y', estado: 'Disponible' },

]



const Aplicacion = () => {
    const [registros, setRegistros] = useState(datosIniciales);
    const [modoEdicion, setModoEdicion] = useState(false);
    const [registroAEditar, setRegistroAEditar] = useState(null);
    const [busqueda, setBusqueda] = useState('');
    const [paginaActual, setPaginaActual] = useState(0);
    const [mensaje, setMensaje] = useState('');
    const [tipoMensaje, setTipoMensaje] = useState('success');

    const mostrarMensaje = (texto, tipo = 'success') => {
        setMensaje(texto);
        setTipoMensaje(tipo);
        setTimeout(() => setMensaje(''), 3500);
    };

    useEffect(() => {
        try {
            const datos = JSON.parse(localStorage.getItem('inventario_v1'));
            if (Array.isArray(datos)) {
                setRegistros(datos);
            }
        } catch (error) {
            console.warn('inventario_v1 no es un arreglo válido:', error);
        }
    }, []);

    useEffect(() => {
        localStorage.setItem('inventario_v1', JSON.stringify(registros));
    }, [registros]);

    const guardarRegistro = (data) => {
        const nombre = (data.nombreMaterial || '').trim();
        const categoria = (data.categoria || '').trim();
        const proveedor = (data.proveedor || '').trim();
        const estado = (data.estado || '').trim();

        if (!nombre) {
            alert('El campo Material es obligatorio.');
            return;
        } else if (!categoria) {
            alert('El campo Categoría es obligatorio.');
            return;
        } else if (data.cantidad === '') {
            alert('El campo Stock es obligatorio.');
            return;
        } else if (data.precio === '') {
            alert('El campo Precio es obligatorio.');
            return;
        } else if (!proveedor) {
            alert('El campo Proveedor es obligatorio.');
            return;
        } else if (!estado) {
            alert('El campo Estado es obligatorio.');
            return;
        }

        const cantidadNum = Number(data.cantidad);
        const precioNum = Number(data.precio);

        if (!Number.isFinite(cantidadNum)) {
            alert('El valor de Stock debe ser un número válido.');
            return;
        } else if (!Number.isFinite(precioNum)) {
            alert('El valor de Precio debe ser un número válido.');
            return;
        } else if (cantidadNum < 0) {
            alert('Stock debe ser mayor o igual a 0.');
            return;
        } else if (precioNum <= 0) {
            alert('Precio debe ser mayor que 0.');
            return;
        } else if (cantidadNum === 0 && (estado === 'Disponible' || estado === 'Bajo stock')) {
            alert('No puedes marcar como Disponible ni Bajo stock cuando el Stock es 0.');
            return;
        }

        const duplicado = registros.some(r => 
            r.nombreMaterial.trim().toLowerCase() === nombre.toLowerCase() && 
            r.proveedor.trim().toLowerCase() === proveedor.toLowerCase() && 
            r.id !== data.id
        );
        if (duplicado) {
            alert('No se permiten materiales con el mismo nombre y proveedor.');
            return;
        }

        const registroFinal = {
            id: data.id ?? uuidv4(),
            nombreMaterial: nombre,
            categoria,
            cantidad: cantidadNum,
            precio: precioNum,
            proveedor,
            estado
        };

        if (modoEdicion) {
            setRegistros(registros.map(r => r.id === data.id ? registroFinal : r));
            setModoEdicion(false);
            setRegistroAEditar(null);
            mostrarMensaje('Producto actualizado correctamente.', 'success');
        } else {
            setRegistros([...registros, registroFinal]);
            mostrarMensaje('Producto agregado correctamente.', 'success');
        }
    };

    const normalizar = (texto) => texto
        .toLowerCase()
        .replace(/á/g, 'a')
        .replace(/é/g, 'e')
        .replace(/í/g, 'i')
        .replace(/ó/g, 'o')
        .replace(/ú/g, 'u')
        .replace(/ñ/g, 'n');

    const busquedaNormalizada = normalizar(busqueda);

    const filtrados = registros.filter(r =>
        normalizar(r.nombreMaterial).includes(busquedaNormalizada) ||
        normalizar(r.proveedor).includes(busquedaNormalizada)
    );

    const porPagina = 5;
    const desplazamiento = paginaActual * porPagina;
    const actuales = filtrados.slice(desplazamiento, desplazamiento + porPagina);

    return (
        <div className="container mt-4">
            <header className="titulo-header text-center mb-4">
                <h1 className="titulo-principal">Inventario de Construcción</h1>
            </header>
            <div className="mb-4">
                <input
                    type="text"
                    value={busqueda}
                    placeholder="Buscar por material o proveedor..."
                    className="form-control"
                    onChange={(e) => {
                        setBusqueda(e.target.value);
                        setPaginaActual(0);
                    }}
                />
            </div>
            {mensaje && (
                <div className={`alert alert-${tipoMensaje} py-2`} role="alert">
                    {mensaje}
                </div>
            )}
            <div className="row align-items-start">
                <div className="col-lg-4 mb-4"><FormularioInventario modoEdicion={modoEdicion} registroAEditar={registroAEditar} guardar={guardarRegistro} /></div>
                <div className="col-lg-8">
                    <table className="table table-hover tabla-personalizada">
                        <thead className="table-dark">
                            <tr><th>Material</th><th>Categoría</th><th>Stock</th><th>Precio</th><th>Proveedor</th><th>Estado</th><th>Acciones</th></tr>
                        </thead>
                        <tbody>
                            {actuales.map(r => <tr key={r.id}><ListaItem registro={r} eliminarRegistro={(id) => { setRegistros(registros.filter(r => r.id !== id)); mostrarMensaje('Producto eliminado correctamente.', 'success'); }} editarRegistro={(id) => { setRegistroAEditar(registros.find(r => r.id === id)); setModoEdicion(true); }} /></tr>)}
                        </tbody>
                    </table>
                    <div className="d-flex justify-content-center mt-4 gap-2">
                        <button 
                            className="btn btn-contenedor"
                            onClick={() => setPaginaActual(paginaActual - 1)}
                            disabled={paginaActual === 0}
                        >
                            <i className="bi bi-chevron-left me-1"></i> Anterior
                        </button>
                        
                        <span 
                            className="d-flex align-items-center fw-bold text-white px-3 rounded" 
                            style={{ backgroundColor: 'var(--azul-oscuro)' }}
                        >
                            Página {paginaActual + 1} de {Math.max(1, Math.ceil(filtrados.length / porPagina))}
                        </span>
                        
                        <button 
                            className="btn btn-contenedor"
                            onClick={() => setPaginaActual(paginaActual + 1)}
                            disabled={paginaActual >= Math.ceil(filtrados.length / porPagina) - 1 || filtrados.length === 0}
                        >
                            Siguiente <i className="bi bi-chevron-right ms-1"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default Aplicacion;