// FormData polyfill for older browsers
export default defineNuxtPlugin(() => {
  if (process.client) {
    // Check if FormData is available
    if (typeof FormData === 'undefined') {
      console.warn('FormData is not available in this browser')
      // You can add a polyfill here if needed
      // For example: import 'formdata-polyfill'
    }
  }
})

