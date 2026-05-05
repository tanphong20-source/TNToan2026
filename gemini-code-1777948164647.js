// Khai báo một Object chứa các bộ đề khác nhau
const quizDatabase = {
    "tuyensinh10": {
        title: "Tài liệu ôn thi tuyển sinh vào lớp 10 THPT (Năm học 2026 - 2027)",
        questions: [
            {
                text: "Rút gọn biểu thức $A = \\sqrt{9x^2} - 2x$ với $x < 0$.",
                options: ["$A = x$", "$A = -5x$", "$A = 5x$", "$A = -x$"],
                correct: 1
            },
            {
                text: "Cho đường tròn $(O; R)$ và dây cung $AB = R\\sqrt{2}$. Tính số đo cung nhỏ $AB$.",
                options: ["$60^\\circ$", "$90^\\circ$", "$120^\\circ$", "$45^\\circ$"],
                correct: 1
            }
        ]
    },
    "thpt2026": {
        title: "Ôn tập Tốt nghiệp THPT 2026 (Theo cấu trúc 2025)",
        questions: [
            {
                text: "Cho hàm số $y = f(x)$ có bảng biến thiên... Tìm khoảng nghịch biến (ví dụ minh họa LaTeX: $y' = x^2 - 4x + 3 < 0$).",
                options: ["$(1; 3)$", "$(3; +\\infty)$", "$(-\\infty; 1)$", "$[-1; 3]$"],
                correct: 0
            },
            {
                text: "Trong không gian $Oxyz$, cho mặt cầu $(S): x^2 + y^2 + z^2 - 2x + 4y - 6z - 2 = 0$. Tìm tọa độ tâm $I$.",
                options: ["$I(1; -2; 3)$", "$I(-1; 2; -3)$", "$I(2; -4; 6)$", "$I(1; 2; 3)$"],
                correct: 0
            }
        ]
    }
};