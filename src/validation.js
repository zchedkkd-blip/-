// ============================================
// ФАЙЛ: validation.js
// ОБЩИЕ ФУНКЦИИ ВАЛИДАЦИИ
// ============================================

// Функция валидации поля "Количество" (самое важное!)
function validateQuantity(input) {
    const errorElement = document.getElementById('quantityError');
    const value = input.value.trim();
    
    // Очищаем предыдущую ошибку
    if (errorElement) {
        errorElement.textContent = '';
    }
    input.classList.remove('is-invalid', 'is-valid');
    
    // Если поле пустое - просто выходим
    if (value === '') {
        return true;
    }
    
    // Проверка 1: только цифры (никаких букв "abc"!)
    if (!/^\d+$/.test(value)) {
        if (errorElement) {
            errorElement.textContent = '❌ Только цифры! Нельзя вводить буквы или символы.';
        }
        input.classList.add('is-invalid');
        return false;
    }
    
    // Преобразуем в число
    const numValue = parseInt(value);
    
    // Проверка 2: положительное число (никаких "-1"!)
    if (numValue <= 0) {
        if (errorElement) {
            errorElement.textContent = '❌ Число должно быть больше 0!';
        }
        input.classList.add('is-invalid');
        return false;
    }
    
    // Проверка 3: не больше 1000
    if (numValue > 1000) {
        if (errorElement) {
            errorElement.textContent = '❌ Максимальное значение: 1000';
        }
        input.classList.add('is-invalid');
        return false;
    }
    
    // Если все проверки пройдены
    input.classList.add('is-valid');
    return true;
}

// Функция валидации цены
function validatePrice(input) {
    const errorElement = document.getElementById('priceError');
    const value = input.value.trim();
    
    if (!errorElement) return true;
    errorElement.textContent = '';
    input.classList.remove('is-invalid', 'is-valid');
    
    if (value === '') return true;
    
    // Проверяем формат числа (с точкой)
    if (!/^\d+(\.\d{1,2})?$/.test(value)) {
        errorElement.textContent = '❌ Формат: 250.00 (два знака после запятой)';
        input.classList.add('is-invalid');
        return false;
    }
    
    const numValue = parseFloat(value);
    if (numValue < 0) {
        errorElement.textContent = '❌ Цена не может быть отрицательной!';
        input.classList.add('is-invalid');
        return false;
    }
    
    input.classList.add('is-valid');
    return true;
}

// Функция валидации баллов
function validatePoints(input) {
    const errorElement = document.getElementById('pointsError');
    const value = input.value.trim();
    
    if (!errorElement) return true;
    errorElement.textContent = '';
    input.classList.remove('is-invalid', 'is-valid');
    
    if (value === '') return true;
    
    if (!/^\d+$/.test(value)) {
        errorElement.textContent = '❌ Только целые числа!';
        input.classList.add('is-invalid');
        return false;
    }
    
    const numValue = parseInt(value);
    if (numValue < 0) {
        errorElement.textContent = '❌ Баллы не могут быть отрицательными!';
        input.classList.add('is-invalid');
        return false;
    }
    
    input.classList.add('is-valid');
    return true;
}

// Функция очистки всех ошибок формы
function clearAllFormErrors() {
    // Очищаем текст ошибок
    document.querySelectorAll('.text-danger').forEach(el => {
        el.textContent = '';
    });
    
    // Убираем классы валидации
    document.querySelectorAll('.form-control').forEach(input => {
        input.classList.remove('is-invalid', 'is-valid');
    });
}

// Функция проверки обязательных полей
function validateRequiredFields() {
    let isValid = true;
    const requiredFields = document.querySelectorAll('[required]');
    
    requiredFields.forEach(field => {
        const value = field.value.trim();
        const fieldName = field.previousElementSibling ? 
                         field.previousElementSibling.textContent : 'Поле';
        
        if (value === '') {
            isValid = false;
            field.classList.add('is-invalid');
            
            // Находим элемент для ошибки
            let errorId = field.id + 'Error';
            let errorElement = document.getElementById(errorId);
            
            if (errorElement) {
                errorElement.textContent = `❌ Поле "${fieldName}" обязательно для заполнения!`;
            }
        } else {
            field.classList.add('is-valid');
        }
    });
    
    return isValid;
}