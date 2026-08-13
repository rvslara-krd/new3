const canvas = document.getElementById('drawingCanvas');
const ctx = canvas.getContext('2d');
const modeSelect = document.getElementById('modeSelect');
const textInput = document.getElementById('textInput');
const sendBtn = document.getElementById('sendBtn');

let isDrawing = false;
let lastX = 0;
let lastY = 0;

// Базовые настройки кисти
ctx.strokeStyle = 'red'; 
ctx.lineJoin = 'round';
ctx.lineCap = 'round';
ctx.lineWidth = 5; 

// Загрузка фонового изображения
const image = new Image();
image.src = 'task.jpg'; // Путь к файлу в вашей папке

image.onload = () => {
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
};


image.onload = () => {
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
};

// Клик по холсту (Начало рисования ИЛИ добавление текста)
canvas.addEventListener('mousedown', (e) => {
    const currentMode = modeSelect.value;

    if (currentMode === 'draw') {
        // Режим рисования
        isDrawing = true;
        [lastX, lastY] = [e.offsetX, e.offsetY];
    } else if (currentMode === 'text') {
        // Режим добавления текста
        const textToDraw = textInput.value.trim();
        if (textToDraw === '') {
            alert('Пожалуйста, введите текст в поле ввода перед кликом!');
            return;
        }
        
        // Настройки шрифта
        ctx.font = 'bold 24px Arial';
        ctx.fillStyle = 'blue'; // Цвет текста (можно изменить на red)
        ctx.textBaseline = 'middle';
        
        // Рисуем текст в точке клика мышкой
        ctx.fillText(textToDraw, e.offsetX, e.offsetY);
    }
});

// Движение мыши (Только для рисования)
canvas.addEventListener('mousemove', (e) => {
    if (!isDrawing || modeSelect.value !== 'draw') return;

    ctx.beginPath();
    ctx.moveTo(lastX, lastY);
    ctx.lineTo(e.offsetX, e.offsetY);
    ctx.stroke();
    [lastX, lastY] = [e.offsetX, e.offsetY];
});

// Остановка рисования
const stopDrawing = () => { isDrawing = false; };
canvas.addEventListener('mouseup', stopDrawing);
canvas.addEventListener('mouseout', stopDrawing);

// Очистить холст
function clearCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
}

// СОХРАНЕНИЕ И ОТПРАВКА PAБОТЫ
sendBtn.addEventListener('click', () => {
    // 1. Скачивание файла на компьютер ученика (как резерв)
    const dataURL = canvas.toDataURL('image/jpeg', 0.9);
    const downloadLink = document.createElement('a');
    downloadLink.download = 'student_work.jpg';
    downloadLink.href = dataURL;
    downloadLink.click();

    // 2. Подготовка к отправке на ваш сервер (через FormData)
    canvas.toBlob((blob) => {
        const formData = new FormData();
        formData.append('student_image', blob, 'work.jpg');
        formData.append('student_id', 'user_123'); // Здесь может быть имя ученика

        console.log('Файл готов к отправке на бэкенд в формате Blob:', blob);
        
        /* 
        РАЗКОММЕНТИРУЙТЕ ЭТОТ БЛОК ДЛЯ СВЯЗИ С ВАШИМ СЕРВЕРОМ:
        
        fetch('https://your-server-api.com', {
            method: 'POST',
            body: formData
        })
        .then(response => response.json())
        .then(data => alert('Работа успешно отправлена учителю!'))
        .catch(err => console.error('Ошибка отправки:', err));
        */
        
        alert('Работа успешно сохранена на компьютер! Если настроен сервер — она улетит к учителю.');
    }, 'image/jpeg', 0.9);
});


