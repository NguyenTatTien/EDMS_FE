// Safe FormData helper utility
export const createFormData = (): FormData | null => {
  try {
    if (typeof FormData !== 'undefined') {
      return new FormData()
    } else {
      console.warn('FormData is not available in this environment')
      return null
    }
  } catch (error) {
    console.error('Error creating FormData:', error)
    return null
  }
}

export const isFormDataSupported = (): boolean => {
  return typeof FormData !== 'undefined'
}

// Safe FormData append function
export const safeAppendToFormData = (formData: FormData | null, key: string, value: any): boolean => {
  try {
    if (formData && isFormDataSupported()) {
      formData.append(key, value)
      return true
    }
    return false
  } catch (error) {
    console.error('Error appending to FormData:', error)
    return false
  }
}

