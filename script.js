// Simple form database and WhatsApp integration
const formDatabase = [];

// Capture form data
function captureFormData(formElement) {
  const formData = new FormData(formElement);
  const data = Object.fromEntries(formData);
  
  // Add timestamp
  data.timestamp = new Date().toLocaleString();
  
  // Store in database
  formDatabase.push(data);  
  console.log('Form stored:', data);
  
  return data;
}

// Generate WhatsApp message from form data
function generateWhatsAppMessage(data) {
  let message = '📋 *Novo Formulário*\n\n';
  
  for (const [key, value] of Object.entries(data)) {
    if (key !== 'timestamp') {
      message += `*${key}:* ${value}\n`;
    }
  }
  
  message += `\n_${data.timestamp}_`;
  
  return encodeURIComponent(message);
}

// Send to WhatsApp
function sendToWhatsApp(data, phoneNumber = '5541989001491') {
  const message = generateWhatsAppMessage(data);
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
  window.open(whatsappUrl, '_blank');
}

// Handle form submission
document.addEventListener('DOMContentLoaded', function() {
  const form = document.querySelector('form');
  
  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Capture form data
      const formData = captureFormData(form);
      
      // Send to WhatsApp
      sendToWhatsApp(formData);
      
      // Reset form
      form.reset();
      
      alert('Formulário enviado! Redirecionando para WhatsApp...');
    });
  }
});

// Get all stored forms
function getAllForms() {
  return formDatabase;
}

// Export forms as JSON
function exportFormsAsJSON() {
  return JSON.stringify(formDatabase, null, 2);
}
