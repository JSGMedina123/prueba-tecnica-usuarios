const ETIQUETAS_ESTADO_CIVIL = {
  soltero: 'Soltero/a',
  casado: 'Casado/a',
  divorciado: 'Divorciado/a',
  viudo: 'Viudo/a',
  union_libre: 'Unión libre',
};

const ETIQUETAS_SEXO = {
  masculino: 'Masculino',
  femenino: 'Femenino',
  otro: 'Otro',
};

export default function UsuarioList({ usuarios, cargando, onEditar, onEliminar }) {
  if (cargando) {
    return <p className="mensaje-info">Cargando usuarios...</p>;
  }

  if (usuarios.length === 0) {
    return <p className="mensaje-info">Todavía no hay usuarios registrados.</p>;
  }

  return (
    <div className="tarjeta tabla-contenedor">
      <table className="tabla-usuarios">
        <thead>
          <tr>
            <th>Identificación</th>
            <th>Usuario</th>
            <th>Nombre completo</th>
            <th>Nacimiento</th>
            <th>Contacto</th>
            <th>Correo</th>
            <th>Estado civil</th>
            <th>Sexo</th>
            <th>Dirección</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {usuarios.map((usuario) => (
            <tr key={usuario.id}>
              <td>{usuario.identificacion}</td>
              <td>{usuario.nombre_usuario}</td>
              <td>{usuario.apellidos}, {usuario.nombres}</td>
              <td>{usuario.fecha_nacimiento}</td>
              <td>{usuario.celular || '—'} {usuario.telefono ? `/ ${usuario.telefono}` : ''}</td>
              <td>{usuario.correo_personal}</td>
              <td>{ETIQUETAS_ESTADO_CIVIL[usuario.estado_civil] || usuario.estado_civil}</td>
              <td>{ETIQUETAS_SEXO[usuario.sexo] || usuario.sexo}</td>
              <td>{usuario.direccion}</td>
              <td className="acciones-tabla">
                <button className="boton boton-mini" onClick={() => onEditar(usuario)}>
                  Editar
                </button>
                <button
                  className="boton boton-mini boton-peligro"
                  onClick={() => onEliminar(usuario)}
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
