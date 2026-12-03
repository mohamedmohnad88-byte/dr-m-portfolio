// whatsapp.js - WhatsApp Deep Link Generator
export function generateWhatsAppLink(phone, message = '') {
  // Clean phone number (remove non-digits)
  const cleanPhone = phone.replace(/\D/g, '');

  // Encode message
  const encodedMessage = encodeURIComponent(message);

  // Generate WhatsApp URL
  return `https://wa.me/${cleanPhone}?text=${encodedMessage}`;
}

export function generateWhatsAppLinkWithParams(phone, params = {}) {
  const {
    projectType = '',
    goal = '',
    budget = '',
    timeline = ''
  } = params;

  let message = `مرحباً Dr_M،\n\nأعجبتني أعمالك وأريد مناقشة مشروع لموقع:\n\n`;

  if (projectType) message += `• نوع المشروع: ${projectType}\n`;
  if (goal) message += `• الهدف الرئيسي: ${goal}\n`;
  if (budget) message += `• الميزانية التقريبية: ${budget}\n`;
  if (timeline) message += `• الموعد المطلوب: ${timeline}\n`;

  message += `\nمتى متاح للكلام؟\n\nشكراً!`;

  return generateWhatsAppLink(phone, message);
}