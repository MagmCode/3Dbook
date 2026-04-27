        const book = document.getElementById('book');
        const wrap = document.querySelector('.book-wrap');
        const coverGroup = document.getElementById('cover-group');
        const backCover = document.getElementById('back-cover');
        const pagesContainer = document.getElementById('pages-container');
        const hint = document.getElementById('hint');

        const quotes = [
            { text: "Lo esencial es invisible a los ojos.", source: "El Principito" },
            { text: "Eres responsable para siempre de lo que domesticaste.", source: "El Principito" },
            { text: "Aceptamos el amor que creemos merecer.", source: "Las ventajas de ser invisible" },
            { text: "Somos infinitos.", source: "Las ventajas de ser invisible" },
            { text: "La lectura hace al hombre completo.", source: "Francis Bacon" },
            { text: "Vives mil vidas leyendo.", source: "G.R.R. Martin" },
            { text: "Un lector vive mil vidas antes de morir.", source: "George R.R. Martin" },
            { text: "No hay amigo tan leal como un libro.", source: "Ernest Hemingway" },
            { text: "El que lee mucho y anda mucho, ve mucho y sabe mucho.", source: "Miguel de Cervantes" },
            { text: "Fin del volumen.", source: "Gracias por leer" }
        ];

        const totalPages = 5;
        for (let i = totalPages; i >= 1; i--) {
            const pageDiv = document.createElement('div');
            pageDiv.className = 'page';
            pageDiv.style.setProperty('--i', i);
            
            const frontIndex = (i - 1) * 2;
            const backIndex = frontIndex + 1;
            
            const qF = quotes[frontIndex] || { text: "", source: "" };
            const qB = quotes[backIndex] || { text: "", source: "" };

            pageDiv.innerHTML = `
                <div class="sheet front">
                    <div class="quote-box">
                        <p class="quote-text">"${qF.text}"</p>
                        <p class="quote-source">— ${qF.source}</p>
                    </div>
                    <span class="page-num">${frontIndex + 1}</span>
                </div>
                <div class="sheet back">
                    <div class="quote-box">
                        <p class="quote-text">"${qB.text}"</p>
                        <p class="quote-source">— ${qB.source}</p>
                    </div>
                    <span class="page-num">${backIndex + 1}</span>
                </div>
            `;
            pagesContainer.appendChild(pageDiv);
        }

        const pages = document.querySelectorAll('.page');

        // Función reutilizable para cerrar todo y reiniciar
        function closeBook() {
            if (!book.classList.contains('open')) return;
            book.classList.remove('open');
            hint.innerText = "Haz clic en el libro para abrirlo";
            pages.forEach(p => p.classList.remove('flipped'));
        }

        // Abrir y cerrar mediante la portada inicial
        coverGroup.addEventListener('click', () => {
            if (book.classList.contains('open')) {
                closeBook();
            } else {
                book.classList.add('open');
                hint.innerText = "Haz clic en las hojas para avanzar o en las tapas para cerrar";
            }
        });

        // Permitir cerrar el libro dándole a la contraportada trasera (cuando te quedas sin páginas)
        backCover.addEventListener('click', () => {
            closeBook();
        });

        // Control de los Flips de cada página
        pages.forEach((page) => {
            page.addEventListener('click', (e) => {
                e.stopPropagation(); 
                if (!book.classList.contains('open')) return;
                page.classList.toggle('flipped');
            });
        });

        // Efecto Hover / Inclinación 3D (Solo cuando está cerrado)
        wrap.addEventListener('mousemove', (e) => {
            if (book.classList.contains('open')) return;
            const rect = wrap.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            book.style.setProperty('--rx', `${15 + (-y * 30)}deg`);
            book.style.setProperty('--ry', `${-15 + (x * 30)}deg`);
        });

        wrap.addEventListener('mouseleave', () => {
            if (book.classList.contains('open')) return;
            book.style.setProperty('--rx', `15deg`);
            book.style.setProperty('--ry', `-15deg`);
        });
