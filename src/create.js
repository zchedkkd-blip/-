// ============================================
// ФАЙЛ: create.js
// ОБРАБОТКА ФОРМЫ ДОБАВЛЕНИЯ ТОВАРА
// ============================================

// Когда страница полностью загрузится
document.addEventListener('DOMContentLoaded', function() {
    
    // Получаем элементы формы
    const form = document.getElementById('addProductForm');
    const submitBtn = document.getElementById('submitBtn');
    const resetBtn = document.getElementById('resetBtn');
    
    // Поля формы
    const productName = document.getElementById('productName');
    const productCategory = document.getElementById('productCategory');
    const productQuantity = document.getElementById('productQuantity');
    const productUnit = document.getElementById('productUnit');
    const productPrice = document.getElementById('productPrice');
    const productPoints = document.getElementById('productPoints');
    const productDescription = document.getElementById('productDescription');
    
    // Проверяем, что все элементы существуют
    if (!form || !submitBtn) {
        console.error('Не найдены элементы формы!');
        return;
    }
    
    // Обработка отправки формы
    form.addEventListener('submit', function(event) {
        event.preventDefault(); // Останавливаем стандартную отправку
        
        // Очищаем предыдущие ошибки
        clearAllFormErrors();
        
        // Проверяем обязательные поля
        if (!validateRequiredFields()) {
            alert('❌ Заполните все обязательные поля!');
            return;
        }
        
        // Проверяем количество (самая важная валидация!)
        if (!validateQuantity(productQuantity)) {
            alert('❌ Исправьте ошибку в поле "Количество"!\n\n' +
                  'Разрешены только:\n' +
                  '• Положительные числа\n' +
                  '• Без букв и символов\n' +
                  '• От 1 до 1000');
            productQuantity.focus();
            return;
        }
        
        // Проверяем цену
        if (!validatePrice(productPrice)) {
            alert('❌ Исправьте ошибку в поле "Цена"!');
            productPrice.focus();
            return;
        }
        
        // Проверяем баллы
        if (!validatePoints(productPoints)) {
            alert('❌ Исправьте ошибку в поле "Баллы"!');
            productPoints.focus();
            return;
        }
        
        // Если все проверки пройдены
        const isAvailableForPoints = document.querySelector('input[name="pointsAvailable"]:checked').value;
        
        // Собираем данные товара
        const productData = {
            name: productName.value,
            category: productCategory.options[productCategory.selectedIndex].text,
            quantity: productQuantity.value + ' ' + productUnit.value,
            price: productPrice.value + ' ₽',
            points: productPoints.value + ' баллов',
            availableForPoints: isAvailableForPoints,
            description: productDescription.value || 'Нет описания'
        };
        
        // Показываем успешное сообщение
        showSuccessMessage(productData);
    });
    
    // Обработка сброса формы
    if (resetBtn) {
        resetBtn.addEventListener('click', function() {
            if (confirm('Вы уверены, что хотите сбросить все поля формы?')) {
                form.reset();
                clearAllFormErrors();
                
                // Анимация сброса
                submitBtn.innerHTML = '<i class="bi bi-check-lg"></i> Добавить товар';
                submitBtn.classList.remove('btn-success');
                submitBtn.classList.add('btn-success');
                
                // Уведомление
                showNotification('Форма успешно сброшена!', 'info');
            }
        });
    }
    
    // Валидация в реальном времени
    productQuantity.addEventListener('blur', function() {
        validateQuantity(this);
    });
    
    productPrice.addEventListener('blur', function() {
        validatePrice(this);
    });
    
    productPoints.addEventListener('blur', function() {
        validatePoints(this);
    });
    
    // Запрет ввода букв в числовые поля
    productQuantity.addEventListener('input', function() {
        this.value = this.value.replace(/[^0-9]/g, '');
    });
    
    productPrice.addEventListener('input', function() {
        this.value = this.value.replace(/[^0-9.]/g, '');
        // Оставляем только одну точку
        if ((this.value.match(/\./g) || []).length > 1) {
            this.value = this.value.slice(0, -1);
        }
    });
    
    productPoints.addEventListener('input', function() {
        this.value = this.value.replace(/[^0-9]/g, '');
    });
});

// Функция показа успешного сообщения
function showSuccessMessage(productData) {
    // Создаем модальное окно
    const modalHTML = `
        <div class="modal fade" id="successModal" tabindex="-1">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content">
                    <div class="modal-header bg-success text-white">
                        <h5 class="modal-title">
                            <i class="bi bi-check-circle-fill"></i> Товар успешно добавлен!
                        </h5>
                        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <div class="alert alert-success">
                            <h6>Данные добавленного товара:</h6>
                            <ul class="mb-0">
                                <li><strong>Наименование:</strong> ${productData.name}</li>
                                <li><strong>Категория:</strong> ${productData.category}</li>
                                <li><strong>Количество:</strong> ${productData.quantity}</li>
                                <li><strong>Цена:</strong> ${productData.price}</li>
                                <li><strong>Баллы:</strong> ${productData.points}</li>
                                <li><strong>Доступен для баллов:</strong> ${productData.availableForPoints}</li>
                            </ul>
                        </div>
                        <p class="text-muted">
                            <i class="bi bi-info-circle"></i> Товар будет отображаться в меню после подтверждения администратора.
                        </p>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">
                            Закрыть
                        </button>
                        <button type="button" class="btn btn-success" onclick="goToAdminPanel()">
                            <i class="bi bi-eye"></i> Посмотреть в меню
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Добавляем модальное окно на страницу
    const modalContainer = document.createElement('div');
    modalContainer.innerHTML = modalHTML;
    document.body.appendChild(modalContainer);
    
    // Показываем модальное окно (используем Bootstrap, если подключен)
    if (typeof bootstrap !== 'undefined') {
        const modal = new bootstrap.Modal(document.getElementById('successModal'));
        modal.show();
    } else {
        // Если Bootstrap не подключен, показываем обычный alert
        alert(
            '✅ Товар успешно добавлен!\n\n' +
            `Наименование: ${productData.name}\n` +
            `Категория: ${productData.category}\n` +
            `Количество: ${productData.quantity}\n` +
            `Цена: ${productData.price}\n` +
            `Баллы: ${productData.points}\n` +
            `Доступен для баллов: ${productData.availableForPoints}\n\n` +
            'Товар будет отображаться в меню после подтверждения администратора.'
        );
        
        // Удаляем модальное окно
        modalContainer.remove();
    }
    
    // Очищаем форму после успешного добавления
    document.getElementById('addProductForm').reset();
    clearAllFormErrors();
}

// Функция перехода в админ-панель
function goToAdminPanel() {
    window.location.href = 'admin.html';
}

// Функция показа уведомления
function showNotification(message, type = 'success') {
    const alertClass = type === 'success' ? 'alert-success' : 
                      type === 'error' ? 'alert-danger' : 
                      type === 'warning' ? 'alert-warning' : 'alert-info';
    
    const notification = document.createElement('div');
    notification.className = `alert ${alertClass} alert-dismissible fade show position-fixed`;
    notification.style.cssText = `
        top: 20px;
        right: 20px;
        z-index: 9999;
        min-width: 300px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    `;
    notification.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(notification);
    
    // Автоматическое скрытие через 5 секунд
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 5000);
}