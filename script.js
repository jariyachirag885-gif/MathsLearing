// random number with given digit length
function randomNumber(digits) {
    const min = Math.pow(10, Math.max(0, digits - 1));
    const max = Math.pow(10, digits) - 1;
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// add one question line
function appendQuestion(container, index, text) {
    const p = document.createElement('p');
    p.textContent = `${index}. ${text}`;
    container.appendChild(p);
}

// attach generator to a form
function generateQuestions(formId, operation) {
    const form = document.getElementById(formId);
    if (!form) return;

    form.addEventListener('submit', e => {
        e.preventDefault();

        const count = parseInt(form.querySelector('[name="count"]').value);
        const digits = parseInt(form.querySelector('[name="digits"]').value);
        const container = form.parentElement.querySelector('.questions');

        container.innerHTML = '';
        const used = new Set();

        for (let i = 1; i <= count; i++) {
            let a, b, key, question;

            if (operation === 'division') {
                // exact division
                do {
                    a = randomNumber(digits);
                    b = randomNumber(digits);
                    key = `${a * b},${b}`;
                } while (used.has(key) || b === 0);
                used.add(key);
                question = `${a * b} ÷ ${b} = ____`;
            } else {
                do {
                    a = randomNumber(digits);
                    b = randomNumber(digits);
                    key = `${a},${b}`;
                } while (used.has(key));
                used.add(key);

                if (operation === 'addition') {
                    question = `${a} + ${b} = ____`;
                } else if (operation === 'subtraction') {
                    const big = Math.max(a, b);
                    const small = Math.min(a, b);
                    question = `${big} - ${small} = ____`;
                } else if (operation === 'multiplication') {
                    question = `${a} × ${b} = ____`;
                }
            }

            appendQuestion(container, i, question);
        }
    });
}

// hook up all forms
generateQuestions('additionForm', 'addition');
generateQuestions('subtractionForm', 'subtraction');
generateQuestions('multiplicationForm', 'multiplication');
generateQuestions('divisionForm', 'division');