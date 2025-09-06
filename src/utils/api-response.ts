/* eslint-disable @typescript-eslint/no-explicit-any */
export const _handleFailedResponse = (response: any) => {
  const { data, status } = response;

  if (!response) {
    return { message: "An Error Occurred, Please try again later" };
  }

  // Handle specific status codes
  if (status === 500) {
    return { message: "Internal Server Error. Please try again later." };
  }

  if(status === 403) {
    return { message: data.detail};
  }

  if (status === 400) {
    if (data && typeof data === 'object') {
      const messages = Object.entries(data)
        .map(([field, errors]) => {
          const fieldName = field.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
          return `${fieldName}: ${Array.isArray(errors) ? errors.join(', ') : errors}`;
        })
        .join('\n');
      return { message: messages || "Invalid input. Please check your data." };
    } else {
      return { message: data.message };
    }
  }

  // Extract errors from the response
  if (data?.errors) {
    if (typeof data?.errors === "string") {
      // Handle simple error messages (e.g., "detail")
      return { message: data?.errors };
    } else if (typeof data?.errors === "object") {
      // Handle structured error messages
      const errorMessages = Object.entries(data?.errors)
        .map(([key, value]) => {
          if (Array.isArray(value)) {
            // Concatenate array messages (e.g., "name": ["Error message"])
            return `${key}: ${value.join(", ")}`;
          }
          if (key === "detail") {
            return `${value}`;
          }
          return `${key}: ${value}`;
        })
        .join(", ");
      return { message: errorMessages || "An unknown error occurred" };
    }
  }

  if (response.errors) {
    if (typeof response.errors === "string") {
      // Handle simple error messages (e.g., "detail")
      return { message: response.errors };
    } else if (typeof response.errors === "object") {
      // Handle structured error messages
      const errorMessages = Object.entries(response.errors)
        .map(([key, value]) => {
          if (Array.isArray(value)) {
            // Concatenate array messages (e.g., "name": ["Error message"])
            return `${key}: ${value.join(", ")}`;
          }
          return `${key}: ${value}`;
        })
        .join(", ");
      return { message: errorMessages || "An unknown error occurred" };
    }
  }

  // Use the message field if available
  if (data.message) {
    return { message: data.message };
  }

  // Fallback to a generic error message
  return { message: "An error occurred, Please try again" };
};
