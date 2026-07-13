import { useCallback, useEffect, useState } from 'react';
import UsuarioForm from './components/UsuarioForm';
import UsuarioList from './components/UsuarioList';
import {
  actualizarUsuario,
  crearUsuario,
  eliminarUsuario,
  listarUsuarios,
} from './api/usuarios';
import './App.css';

export default function App() {
  const [usuarios, setUsuarios] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [usuarioEditar, setUsuarioEditar] = useState(null);
  const [mensaje, setMensaje] = useState(null);
  const [busqueda, setBusqueda] = useState('');

  const cargarUsuarios = useCallback(async (q = '') => {
    setCargando(true);
    try {
      const respuesta = await listarUsuarios(q ? { q } : {});
      // Laravel pagina los resultados; los datos reales vienen en "data"
      setUsuarios(respuesta.data ?? []);
    } catch (err) {
      mostrarMensaje('error', 'No se pudo conectar con el servidor. Verifica que el backend esté corriendo.');
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    cargarUsuarios();
  }, [cargarUsuarios]);

  function mostrarMensaje(tipo, texto) {
    setMensaje({ tipo, texto });
    setTimeout(() => setMensaje(null), 4000);
  }

  async function manejarGuardar(valores) {
    setGuardando(true);
    try {
      if (usuarioEditar) {
        await actualizarUsuario(usuarioEditar.id, valores);
        mostrarMensaje('exito', 'Usuario actualizado correctamente.');
      } else {
        await crearUsuario(valores);
        mostrarMensaje('exito', 'Usuario creado correctamente.');
      }
      setUsuarioEditar(null);
      await cargarUsuarios(busqueda);
    } catch (err) {
      const erroresBackend = err?.response?.data?.errors;
      if (erroresBackend) {
        const primerError = Object.values(erroresBackend)[0]?.[0];
        mostrarMensaje('error', primerError || 'Revisa los datos ingresados.');
      } else {
        mostrarMensaje('error', 'Ocurrió un error al guardar el usuario.');
      }
    } finally {
      setGuardando(false);
    }
  }

  async function manejarEliminar(usuario) {
    const confirmado = window.confirm(
      `¿Eliminar a ${usuario.nombres} ${usuario.apellidos}? Esta acción no se puede deshacer.`
    );
    if (!confirmado) return;

    try {
      await eliminarUsuario(usuario.id);
      mostrarMensaje('exito', 'Usuario eliminado.');
      await cargarUsuarios(busqueda);
    } catch (err) {
      mostrarMensaje('error', 'No se pudo eliminar el usuario.');
    }
  }

  function manejarBuscar(e) {
    e.preventDefault();
    cargarUsuarios(busqueda);
  }

  return (
    <div className="contenedor">
      <header className="encabezado">
        <h1>Gestión de Usuarios · PruebaGF</h1>
        <p>Registro y consulta de usuarios (React + Laravel API)</p>
      </header>

      {mensaje && (
        <div className={`alerta alerta-${mensaje.tipo}`}>{mensaje.texto}</div>
      )}

      <UsuarioForm
        usuarioEditar={usuarioEditar}
        onGuardar={manejarGuardar}
        onCancelar={() => setUsuarioEditar(null)}
        guardando={guardando}
      />

      <section className="tarjeta seccion-lista">
        <div className="encabezado-lista">
          <h2>Usuarios registrados</h2>
          <form className="buscador" onSubmit={manejarBuscar}>
            <input
              type="text"
              placeholder="Buscar por nombre, identificación, correo..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />
            <button type="submit" className="boton boton-secundario">Buscar</button>
          </form>
        </div>

        <UsuarioList
          usuarios={usuarios}
          cargando={cargando}
          onEditar={setUsuarioEditar}
          onEliminar={manejarEliminar}
        />
      </section>
    </div>
  );
}
