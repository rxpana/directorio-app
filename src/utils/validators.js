// Validación de email
export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Validación de usuario
export const validateUser = (userData) => {
  const errors = {};

  if (!userData.name || userData.name.trim() === '') {
    errors.name = 'El nombre es requerido';
  }

  if (!userData.email || userData.email.trim() === '') {
    errors.email = 'El email es requerido';
  } else if (!validateEmail(userData.email)) {
    errors.email = 'El email no es válido';
  }

  if (!userData.gender) {
    errors.gender = 'El género es requerido';
  }

  if (!userData.status) {
    errors.status = 'El estado es requerido';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

// Validación de post
export const validatePost = (postData) => {
  const errors = {};

  if (!postData.title || postData.title.trim() === '') {
    errors.title = 'El título es requerido';
  } else if (postData.title.length > 40) {
    errors.title = 'El título no puede tener más de 40 caracteres';
  } else if (/^\d+$/.test(postData.title)) {
    errors.title = 'El título no puede contener únicamente números';
  }

  if (!postData.body || postData.body.trim() === '') {
    errors.body = 'El contenido es requerido';
  } else if (postData.body.length > 200) {
    errors.body = 'El contenido no puede tener más de 200 caracteres';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};