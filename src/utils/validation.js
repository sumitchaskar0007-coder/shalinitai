export function validateComplaintForm(data) {
  const errors = {};

  if (!data.name?.trim()) {
    errors.name = 'Name is required';
  } else if (data.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters';
  }

  if (!data.mobile?.trim()) {
    errors.mobile = 'Mobile number is required';
  } else if (!/^[6-9]\d{9}$/.test(data.mobile.replace(/\s/g, ''))) {
    errors.mobile = 'Enter a valid 10-digit Indian mobile number';
  }

  if (!data.category) {
    errors.category = 'Please select a category';
  }

  if (!data.description?.trim()) {
    errors.description = 'Description is required';
  } else if (data.description.trim().length < 20) {
    errors.description = 'Description must be at least 20 characters';
  }

  return errors;
}
