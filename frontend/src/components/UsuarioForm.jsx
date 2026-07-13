import { useEffect, useState } from 'react';
import { validarFormulario } from '../utils/validacion';

const VALORES_INICIALES = {
  identificacion: '',
  nombre_usuario: '',
  apellidos: '',
  nombres: '',
  fecha_nacimiento: '',
  celular: '',
  telefono: '',
  correo_personal: '',
  estado_civil: '',
  sexo: '',
  direccion: '',
};

export default function UsuarioForm({ usuarioEditar, onGuardar, onCancelar, guardando }) {
  const [valores, setValores] = useState(VALORES_INICIALES);
  const [errores, setErrores] = useState({});

  // Si nos pasan un usuario para editar, precargamos el formulario
  useEffect(() => {
    if (usuarioEditar) {
      setValores({ ...VALORES_INICIALES, ...usuarioEditar });
    } else {
      setValores(VALORES_INICIALES);
    }
    setErrores({});
  }, [usuarioEditar]);

  function manejarCambio(e) {
    const { name, value } = e.target;
    setValores((prev) => ({ ...prev, [name]: value }));
  }

  function manejarEnvio(e) {
    e.preventDefault();
    const erroresValidacion = validarFormulario(valores);
    setErrores(erroresValidacion);

    if (Object.keys(erroresValidacion).length > 0) {
      return;
    }

    onGuardar(valores);
  }

  return (
    <form className="tarjeta formulario" onSubmit={manejarEnvio} noValidate>
      <h2>{usuarioEditar ? 'Editar usuario' : 'Nuevo usuario'}</h2>

      <div className="grid-formulario">
        <Campo
          label="Identificación"
          name="identificacion"
          value={valores.identificacion}
          onChange={manejarCambio}
          error={errores.identificacion}
        />
        <Campo
          label="Nombre de usuario"
          name="nombre_usuario"
          value={valores.nombre_usuario}
          onChange={manejarCambio}
          error={errores.nombre_usuario}
        />
        <Campo
          label="Apellidos"
          name="apellidos"
          value={valores.apellidos}
          onChange={manejarCambio}
          error={errores.apellidos}
        />
        <Campo
          label="Nombres"
          name="nombres"
          value={valores.nombres}
          onChange={manejarCambio}
          error={errores.nombres}
        />
        <Campo
          label="Fecha de nacimiento"
          name="fecha_nacimiento"
          type="date"
          value={valores.fecha_nacimiento}
          onChange={manejarCambio}
          error={errores.fecha_nacimiento}
        />
        <Campo
          label="Celular"
          name="celular"
          value={valores.celular}
          onChange={manejarCambio}
          error={errores.celular}
          requerido={false}
        />
        <Campo
          label="Teléfono"
          name="telefono"
          value={valores.telefono}
          onChange={manejarCambio}
          error={errores.telefono}
          requerido={false}
        />
        <Campo
          label="Correo personal"
          name="correo_personal"
          type="email"
          value={valores.correo_personal}
          onChange={manejarCambio}
          error={errores.correo_personal}
        />

        <div className="campo">
          <label htmlFor="estado_civil">Estado civil</label>
          <select
            id="estado_civil"
            name="estado_civil"
            value={valores.estado_civil}
            onChange={manejarCambio}
          >
            <option value="">Selecciona...</option>
            <option value="soltero">Soltero/a</option>
            <option value="casado">Casado/a</option>
            <option value="divorciado">Divorciado/a</option>
            <option value="viudo">Viudo/a</option>
            <option value="union_libre">Unión libre</option>
          </select>
          {errores.estado_civil && <span className="error">{errores.estado_civil}</span>}
        </div>

        <div className="campo">
          <label htmlFor="sexo">Sexo</label>
          <select id="sexo" name="sexo" value={valores.sexo} onChange={manejarCambio}>
            <option value="">Selecciona...</option>
            <option value="masculino">Masculino</option>
            <option value="femenino">Femenino</option>
            <option value="otro">Otro</option>
          </select>
          {errores.sexo && <span className="error">{errores.sexo}</span>}
        </div>

        <div className="campo campo-ancho">
          <label htmlFor="direccion">Dirección o ubicación</label>
          <textarea
            id="direccion"
            name="direccion"
            rows={2}
            value={valores.direccion}
            onChange={manejarCambio}
          />
          {errores.direccion && <span className="error">{errores.direccion}</span>}
        </div>
      </div>

      <div className="acciones-formulario">
        <button type="submit" className="boton boton-primario" disabled={guardando}>
          {guardando ? 'Guardando...' : usuarioEditar ? 'Actualizar' : 'Guardar'}
        </button>
        {usuarioEditar && (
          <button type="button" className="boton boton-secundario" onClick={onCancelar}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}

function Campo({ label, name, value, onChange, error, type = 'text', requerido = true }) {
  return (
    <div className="campo">
      <label htmlFor={name}>
        {label} {requerido && <span className="requerido">*</span>}
      </label>
      <input id={name} name={name} type={type} value={value ?? ''} onChange={onChange} />
      {error && <span className="error">{error}</span>}
    </div>
  );
}
