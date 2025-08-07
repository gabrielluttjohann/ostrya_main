interface FormData {
  floatingName: string;
  floatingPhone: string;
  floatingValue: string;
  floatingInput: string;
}

/**
 * Validates the form data to ensure all fields are provided.
 *
 * @param {FormData} formData - The form data containing the name, phone, value, and input.
 * @returns {string | null} - Returns a validation error message if any field is missing, otherwise null.
 */
export const validateFormData = ({
  floatingName,
  floatingPhone,
  floatingValue,
  floatingInput,
}: FormData): string | null => {
  if (!floatingName || !floatingPhone || !floatingValue || !floatingInput) {
    return "Todos os campos são obrigatórios.";
  }
  return null;
};
