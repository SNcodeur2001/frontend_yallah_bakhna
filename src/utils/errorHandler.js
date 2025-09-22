export const formatError = (error) => {
  // Erreurs Zod de validation
  if (error.response?.data?.errors) {
    return {
      type: 'validation',
      message: error.response.data.errors.map(err => err.message).join('\n'),
      errors: error.response.data.errors
    };
  }

  // Erreur d'authentification
  if (error.response?.status === 401) {
    return {
      type: 'auth',
      message: 'Session expirée. Veuillez vous reconnecter.'
    };
  }

  // Erreur d'autorisation
  if (error.response?.status === 403) {
    return {
      type: 'permission',
      message: 'Vous n\'avez pas les permissions nécessaires.'
    };
  }

  // Erreurs génériques du backend
  if (error.response?.data?.message) {
    return {
      type: 'api',
      message: error.response.data.message
    };
  }

  // Erreur par défaut
  return {
    type: 'unknown',
    message: 'Une erreur inattendue est survenue.'
  };
};