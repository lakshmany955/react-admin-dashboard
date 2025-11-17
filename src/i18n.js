import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

const resources = {
  en: { translation: { login: 'Login', dashboard: 'Dashboard', users: 'Users', products: 'Products' }},
  es: { translation: { login: 'Iniciar sesión', dashboard: 'Tablero', users: 'Usuarios', products: 'Productos' }},
}

i18n.use(initReactI18next).init({
  resources,
  lng: 'en',
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
})

export default i18n
