// 1. Đọc xem người dùng muốn làm đề nào từ URL (ví dụ: ?exam=tuyensinh10)
const urlParams = new URLSearchParams(window.location.search);
const examId = urlParams.get('exam');

// 2. Lấy dữ liệu tương ứng từ file data.js
let currentQuizData = [];

if (examId && quizDatabase[examId]) {
    document.getElementById('exam-title').innerText = quizDatabase[examId].title;
    currentQuizData = quizDatabase[examId].questions;
    renderQuiz();
} else {
    document.getElementById('exam-title').innerText = "Không tìm thấy đề thi. Vui lòng quay lại.";
    document.querySelector('.btn-submit').style.display = 'none';
}

// 3. Hàm tạo HTML cho các câu hỏi
function renderQuiz() {
    const container = document.getElementById('quiz-container');
    let htmlContent = '';

    currentQuizData.forEach((q, index) => {
        htmlContent += `<div class="question-box">
            <p><strong>Câu ${index + 1}:</strong> ${q.text}</p>
            <div class="options">`;
        
        q.options.forEach((opt, optIndex) => {
            htmlContent += `<label>
                <input type="radio" name="q_${index}" value="${optIndex}"> ${opt}
            </label><br>`;
        });

        htmlContent += `</div></div>`;
    });

    container.innerHTML = htmlContent;

    // Kích hoạt MathJax để vẽ công thức Toán
    if (window.MathJax) {
        MathJax.typesetPromise();
    }
}

// 4. Hàm chấm điểm
function submitQuiz() {
    let score = 0;
    const pointsPerQ = 10 / currentQuizData.length;

    currentQuizData.forEach((q, index) => {
        const selected = document.querySelector(`input[name="q_${index}"]:checked`);
        if (selected && parseInt(selected.value) === q.correct) {
            score += pointsPerQ;
        }
    });

    document.getElementById('result-box').style.display = 'block';
    document.getElementById('score-display').innerText = Math.round(score * 100) / 100;
}