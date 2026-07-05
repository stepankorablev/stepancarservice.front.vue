const ERROR_CODES = {
  INVALID_USERNAME_OR_PASSWORD: 'Некорректные данные для входа',
  auth: 'Пожалуйста, авторизуйтесь'
}

export function error (code) {
  return ERROR_CODES[code] ? ERROR_CODES[code] : 'Неизвестная ошибка источника'
}
