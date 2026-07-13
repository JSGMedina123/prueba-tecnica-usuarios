// Validaciones basicas en el cliente. El backend vuelve a validar todo,
// esto solo mejora la experiencia de usuario evitando viajes innecesarios al servidor.

const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const REGEX_SOLO_NUMEROS = /^[0-9]+$/;

export function validarFormulario(valores) {
  const errores = {};

  if (!valores.identificacion?.trim()) {
    errores.identificacion = 'La identificacion es obligatoria.';
  } else if (!REGEX_SOLO_NUMEROS.test(valores.identificacion.trim())) {
    errores.identificacion = 'La identificacion debe contener solo numeros.';
  }

  if (!valores.nombre_usuario?.trim()) {
    errores.nombre_usuario = 'El nombre de usuario es obligatorio.';
  }

  if (!valores.apellidos?.trim()) {
    errores.apellidos = 'Los apellidos son obligatorios.';
  }

  if (!valores.nombres?.trim()) {
    errores.nombres = 'Los nombres son obligatorios.';
  }

  if (!valores.fecha_nacimiento) {
    errores.fecha_nacimiento = 'La fecha de nacimiento es obligatoria.';
  } else if (new Date(valores.fecha_nacimiento) >= new Date()) {
    errores.fecha_nacimiento = 'La fecha debe ser anterior a hoy.';
  }

  if (valores.celular && !REGEX_SOLO_NUMEROS.test(valores.celular)) {
    errores.celular = 'El celular debe contener solo numeros.';
  }

  if (valores.telefono && !REGEX_SOLO_NUMEROS.test(valores.telefono)) {
    errores.telefono = 'El telefono debe contener solo numeros.';
  }

  if (!valores.correo_personal?.trim()) {
    errores.correo_personal = 'El correo personal es obligatorio.';
  } else if (!REGEX_EMAIL.test(valores.correo_personal.trim())) {
    errores.correo_personal = 'Ingresa un correo electronico valido.';
  }

  if (!valores.estado_civil) {
    errores.estado_civil = 'Selecciona un estado civil.';
  }

  if (!valores.sexo) {
    errores.sexo = 'Selecciona el sexo.';
  }

  if (!valores.direccion?.trim()) {
    errores.direccion = 'La direccion es obligatoria.';
  }

  return errores;
}
