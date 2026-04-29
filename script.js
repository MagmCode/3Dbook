        const book = document.getElementById('book');
        const wrap = document.querySelector('.book-wrap');
        const coverGroup = document.getElementById('cover-group');
        const backCover = document.getElementById('back-cover');
        const pagesContainer = document.getElementById('pages-container');
        const hint = document.getElementById('hint');

        const quotes = [
            // El Principito
            { text: "Lo esencial es invisible a los ojos.", source: "El Principito" },
            { text: "Eres responsable para siempre de lo que domesticaste.", source: "El Principito" },
            { text: "Fue el tiempo que pasaste con tu rosa lo que la hizo tan importante.", source: "El Principito" },
            { text: "Todas las personas mayores han sido primero niños. (Pero pocas lo recuerdan).", source: "El Principito" },

            // Las ventajas de ser invisible
            { text: "Aceptamos el amor que creemos merecer.", source: "Las ventajas de ser invisible" },
            { text: "Somos infinitos.", source: "Las ventajas de ser invisible" },
            { text: "Ese momento en el que sabes que no eres una triste historia. Estás vivo.", source: "Las ventajas de ser invisible" },
            { text: "No puedes quedarte ahí sentado y poner la vida de todos los demás por delante de la tuya.", source: "Las ventajas de ser invisible" },

            // Los siete maridos de Evelyn Hugo
            { text: "Porque son solo maridos. La que importa es Evelyn Hugo.", source: "Los siete maridos de Evelyn Hugo" },
            { text: "No ignores la mitad de lo que soy para que te resulte más fácil amarme.", source: "Los siete maridos de Evelyn Hugo" },
            { text: "Cuando se te presente una oportunidad para cambiar tu vida, prepárate para hacer lo que sea necesario.", source: "Los siete maridos de Evelyn Hugo" },
            { text: "El mundo no te da cosas, tú las tomas.", source: "Los siete maridos de Evelyn Hugo" },

            // Harry Potter
            { text: "Son nuestras elecciones las que muestran lo que somos, mucho más que nuestras habilidades.", source: "Harry Potter" },
            { text: "La felicidad se puede hallar hasta en los más oscuros momentos, si recordamos encender la luz.", source: "Harry Potter" },
            { text: "Para una mente bien organizada, la muerte no es más que la siguiente gran aventura.", source: "Harry Potter" },
            { text: "No sientas pena de los muertos, sino de los vivos, y sobre todo de aquellos que viven sin amor.", source: "Harry Potter" },

            // Los Juegos del Hambre (Originales)
            { text: "¡Felices Juegos del Hambre! Y que la suerte esté siempre de su parte.", source: "Los Juegos del Hambre" },
            { text: "Eres un pintor. Eres un panadero. Te gusta dormir con las ventanas abiertas.", source: "Los Juegos del Hambre" },
            { text: "Sabes que podrías vivir mil vidas y aun así no lo merecerías, ¿verdad?", source: "Los Juegos del Hambre" },
            { text: "Diente de león en la primavera. La parte de mí que no sabía que podía sobrevivir.", source: "Los Juegos del Hambre" },

            // Amanecer en la cosecha (Sunrise on the Reaping)
            { text: "El Capitolio no solo quita vidas, quita la posibilidad de ser quienes debimos ser.", source: "Amanecer en la cosecha" },
            { text: "Hay una diferencia entre sobrevivir y vivir, y nosotros olvidamos cuál era hace mucho tiempo.", source: "Amanecer en la cosecha" },
            { text: "La esperanza es lo único más fuerte que el miedo, pero también es lo más peligroso.", source: "Amanecer en la cosecha" },
            { text: "A veces, el silencio es el grito más fuerte que puedes lanzar contra el sistema.", source: "Amanecer en la cosecha" },

            // La Selección
            { text: "Espero que encuentres a alguien sin quien no puedas vivir. Y espero que nunca tengas que intentarlo.", source: "La Selección" },
            { text: "No es una competición. No para mí. Es un privilegio.", source: "La Selección" },
            { text: "No te vayas. No quiero ser el rey a menos que tú seas mi reina.", source: "La Selección" },
            { text: "Puede que no seas un ángel, pero eres lo más parecido que he visto.", source: "La Selección" },

            // Percy Jackson
            { text: "A veces los mortales pueden ser más horribles que los monstruos.", source: "Percy Jackson" },
            { text: "Incluso la fuerza debe inclinarse ante la sabiduría a veces.", source: "Percy Jackson" },
            { text: "Los dioses están mal. Tienen tantos defectos como nosotros.", source: "Percy Jackson" },
            { text: "No dejes que la realidad te impida creer en lo imposible.", source: "Percy Jackson" },

            // Príncipe del Sol
            { text: "El destino de los que aman es arder.", source: "Príncipe del Sol" },
            { text: "Un corazón roto es un corazón que ha amado, y eso es lo más valioso del mundo.", source: "Príncipe del Sol" },
            { text: "La lealtad duele cuando el corazón quiere ir en otra dirección.", source: "Príncipe del Sol" },
            { text: "No hay oscuridad tan profunda que una pequeña chispa no pueda desafiar.", source: "Príncipe del Sol" },

            // Ladrona de la Luna
            { text: "La oscuridad no es el enemigo, es el refugio de los que no quieren ser encontrados.", source: "Ladrona de la Luna" },
            { text: "Incluso en la noche más fría, hay estrellas que nos guían a casa.", source: "Ladrona de la Luna" },
            { text: "Robar un suspiro es más difícil que robar un tesoro.", source: "Ladrona de la Luna" },
            { text: "La verdad siempre encuentra su camino, incluso bajo la luz de una luna mentirosa.", source: "Ladrona de la Luna" },

            // Corte del Eclipse
            { text: "Incluso cuando el sol se apague, nosotros seguiremos brillando en las sombras.", source: "Corte del Eclipse" },
            { text: "El eclipse es el momento donde dos mundos se tocan sin destruirse.", source: "Corte del Eclipse" },
            { text: "El poder no significa nada si no tienes con quién compartir el trono.", source: "Corte del Eclipse" },
            { text: "A veces, para salvar la luz, hay que aprender a bailar con la sombra.", source: "Corte del Eclipse" },

            // La danza de los cisnes (Claudia Ramírez & Raiza Revelles)
            { text: "En el escenario, el dolor se convierte en arte y el miedo en elegancia.", source: "La danza de los cisnes" },
            { text: "Cada movimiento cuenta una historia que las palabras no se atreven a pronunciar.", source: "La danza de los cisnes" },
            { text: "Para volar como un cisne, primero tienes que aprender a sobrevivir al lago.", source: "La danza de los cisnes" },
            { text: "La perfección es una jaula de cristal, hermosa pero asfixiante.", source: "La danza de los cisnes" },

            // Heartstopper
            { text: "Solo quería decirte que eres mi persona favorita.", source: "Heartstopper" },
            { text: "No dejes que nadie te haga sentir que no puedes ser quien eres.", source: "Heartstopper" },
            { text: "No dejes que nadie te haga desaparecer, Charlie?", source: "Heartstopper" },
            { text: "A veces, el amor es simplemente estar ahí cuando alguien te necesita.", source: "Heartstopper" },

            // Bajo la misma estrella
            { text: "Mis pensamientos son estrellas con las que no puedo formar constelaciones.", source: "Bajo la misma estrella" },
            { text: "El mundo no es una fábrica de conceder deseos.", source: "Bajo la misma estrella" },
            { text: "Es difícil encontrar buenos amigos, e imposible olvidarlos", source: "Bajo la misma estrella" },
            { text: "Pero todo el mundo debería tener amor verdadero, y debería durar como mínimo toda la vida.", source: "Bajo la misma estrella" },

            // Uno siempre cambia al amor de su vida
            { text: "No se olvida, se supera. No se supera, se acepta.", source: "Uno siempre cambia al amor de su vida" },
            { text: "A veces la persona que más necesitas es la que aprendes a ser tú mismo.", source: "Uno siempre cambia al amor de su vida" },
            { text: "Mereces un amor que te haga sentir que no estás loco por querer tanto.", source: "Uno siempre cambia al amor de su vida" },
            { text: "Uno siempre cambia al amor de su vida por otro amor o por otra vida.", source: "Uno siempre cambia al amor de su vida" },

            // La biblioteca de la medianoche
            { text: "No hace falta entender la vida. Solo hace falta vivirla.", source: "La biblioteca de la medianoche" },
            { text: "La única manera de aprender es viviendo.", source: "La biblioteca de la medianoche" },
            { text: "Entre la vida y la muerte hay una biblioteca con estanterías infinitas.", source: "La biblioteca de la medianoche" },
            { text: "Nunca ignores tu potencial solo porque no encaja en la vida que tienes ahora.", source: "La biblioteca de la medianoche" },

            // Pétalos de papel
            { text: "A veces, las personas son como libros: solo ves la portada hasta que decides leerlas.", source: "Pétalos de papel" },
            { text: "El papel es más paciente que los hombres.", source: "Pétalos de papel" },
            { text: "Cada pétalo que cae es una historia que merece ser contada.", source: "Pétalos de papel" },
            { text: "Escribir es la única forma de no dejar que los recuerdos se marchiten.", source: "Pétalos de papel" },

            // Escuchas girl in red
            { text: "No es solo una pregunta sobre música, es una forma de saber si ves el mundo como yo.", source: "¿Escuchas girl in red?" },
            { text: "Hay canciones que se sienten como un hogar cuando el resto del mundo es ruido.", source: "¿Escuchas girl in red?" },
            { text: "A veces el silencio dice más que cualquier letra de canción.", source: "¿Escuchas girl in red?" },
            { text: "Encontrar a alguien que comparta tus mismas dudas es encontrar libertad.", source: "¿Escuchas girl in red?" },

            // La canción del lobo (Green Creek)
            { text: "Huele a bosque y lluvia y a casa.", source: "La canción del lobo" },
            { text: "Tú eres mi manada.", source: "La canción del lobo" },
            { text: "Cuando te encontré, pensé que eras el mundo entero", source: "La canción del lobo" },
            { text: "Eres bastones de caramelo y piña, épico y asombroso.", source: "La canción del lobo" },

            // Atmosphere
            { text: "Cada día es una nueva oportunidad para ser una versión diferente de ti mismo.", source: "Atmosphere" },
            { text: "Dios bendiga a cada alma que intenta encontrar la luz en un mundo oscuro.", source: "Atmosphere" },
            { text: "La vida es lo que haces de ella, así que haz que valga la pena.", source: "Atmosphere" },
            { text: "No olvides sonreír, incluso cuando el cielo se esté cayendo.", source: "Atmosphere" },
           
            // ¿Y si no es conmingo?
            { text: "Si cada una de nosotras fuera un libro, el suyo sería mucho más complejo de lo que sería el mío.", source: "¿Y si no es conmingo?" },
            { text: "Puedo estar en cualquier lugar del mundo, pero mientras esté contigo cualquier espacio es casa.", source: "¿Y si no es conmingo?" },
            { text: "Y cuando se aman los libros como los amo yo, se convierten en detalles muy precisos que se adhieren a recuerdos.", source: "¿Y si no es conmingo?" },
            { text: "Éramos polos opuestos que, sin embargo, encajaban sin dificultad en un rompecabezas que juntas habíamos construido por error o porque así debía ser.", source: "¿Y si no es conmingo?" },
            
            // Sí, si es contigo
            { text: "Contigo el mundo se siente un poquito menos caótico y mucho más brillante.", source: "Sí, si es contigo" },
            { text: "Florecer exige pasar por todas las estaciones", source: "Sí, si es contigo" },
            { text: "A veces el destino te pone frente a la persona correcta en el momento más inesperado.", source: "Sí, si es contigo" },
            { text: "Contigo todo lo que con nadie nunca.", source: "Sí, si es contigo" },

            // Después del amor, nosotras (Virginia Petro de León)
            { text: "Nos enseñaron a amar con miedo, pero estamos aprendiendo a soltar con valentía.", source: "Después del amor, nosotras" },
            { text: "El amor no debería ser una guerra donde alguien tenga que perderse para que el otro gane.", source: "Después del amor, nosotras" },
            { text: "Es difícil lavar el rastro de las heridas, pero siempre podemos volver a amar.", source: "Después del amor, nosotras" },
            { text: "Sanar es aceptar que algunas historias no tienen un final feliz, pero sí un final necesario.", source: "Después del amor, nosotras" },

            // No sé cómo mostrar dónde me duele (Amalia Andrade)
            { text: "Sentir demasiado no es una debilidad, es una forma de valentía que pocos se atreven a ejercer.", source: "No sé cómo mostrar dónde me duele" },
            { text: "A veces el dolor no necesita una explicación, solo necesita un lugar donde descansar.", source: "No sé cómo mostrar dónde me duele" },
            { text: "Sanar no significa que el dolor nunca existió, sino que ya no controla tu vida.", source: "No sé cómo mostrar dónde me duele" },
            { text: "Está bien no tener todas las respuestas mientras sigas haciendo las preguntas correctas.", source: "No sé cómo mostrar dónde me duele" },

            // Otros autores
            { text: "El destino es una excusa para aquellos que tienen demasiado miedo de tomar sus propias decisiones.", source: "Lore" },
            { text: "No son los dioses quienes nos hacen lo que somos. Somos nosotros quienes los creamos.", source: "Lore" },
            { text: "Un lector vive mil vidas antes de morir.", source: "George R.R. Martin" },
            { text: "No hay amigo tan leal como un libro.", source: "Ernest Hemingway" },
            { text: "El que lee mucho y anda mucho, ve mucho y sabe mucho.", source: "Miguel de Cervantes" }
        ];

        // Mezclar las páginas aleatoriamente pero manteniendo los pares (front/back)
        function shuffleArray(a) {
            for (let i = a.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [a[i], a[j]] = [a[j], a[i]];
            }
        }

        // Activar aleatoriedad: mezclar quotes completamente (front/back también aleatorios)
        shuffleArray(quotes);

        const totalPages = quotes.length % 2 === 0 ? quotes.length / 2 : Math.floor(quotes.length / 2);
        for (let i = totalPages; i >= 1; i--) {
            const pageDiv = document.createElement('div');
            pageDiv.className = 'page';
            pageDiv.setAttribute('tabindex', '0');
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

        // Buscador de páginas: ir directamente a la página (por número de quote -> página)
        const pageSearchForm = document.getElementById('page-search-form');
        const pageSearchInput = document.getElementById('page-search-input');

        function goToPageNumber(n, opts = {}) {
            if (n == null) return;
            let num = parseInt(String(n).trim(), 10);
            if (isNaN(num)) return;
            // limitar entre 1 y número total de quotes
            num = Math.max(1, Math.min(num, quotes.length));
            // cada página contiene hasta 2 quotes -> calcular índice de página objetivo (1-based)
            const targetPage = Math.ceil(num / 2);
            const showBack = (num % 2 === 0);

            // Si estamos en modo móvil (vista única), navegar por la secuencia móvil
            if (mobileMode && mobileSequence && mobileSequence.length) {
                // buscar el índice en mobileSequence cuyo .page-num coincida con `num`
                const found = mobileSequence.findIndex(node => {
                    const pn = node.querySelector ? node.querySelector('.page-num') : null;
                    if (!pn) return false;
                    return parseInt(pn.textContent, 10) === num;
                });
                if (found !== -1) {
                    showMobileIndex(found);
                    return;
                }
            }

            // abrir libro si está cerrado
            if (!book.classList.contains('open')) {
                book.classList.add('open');
                hint.innerText = "Haz clic en las hojas para avanzar o retroceder";
            }

            // Voltear todas las páginas necesarias. Las páginas con índice menor
            // al target deben quedar volteadas; además, si la quote pedida es
            // la parte trasera (número par), volteamos la propia página objetivo.
            pages.forEach(p => {
                const i = parseInt(p.style.getPropertyValue('--i'), 10) || 0;
                if (i < targetPage || (i === targetPage && showBack)) {
                    p.classList.add('flipped');
                } else {
                    p.classList.remove('flipped');
                }
            });

            const suppress = opts && opts.suppressFocus;
            setTimeout(() => {
                updateEndButton();
                const match = Array.from(pages).find(p => parseInt(p.style.getPropertyValue('--i'), 10) === targetPage);
                if (match) {
                    try {
                        if (suppress) {
                            match.focus();
                            // quitar foco inmediatamente después para evitar el recuadro visible
                            setTimeout(() => { try { if (document.activeElement === match) match.blur(); } catch (e) {} }, 80);
                        } else {
                            match.focus();
                        }
                    } catch (e) {}
                    // Asegurar que el target muestre la cara correcta
                    if (showBack) match.classList.add('flipped'); else match.classList.remove('flipped');
                }
            }, 350);
        }

        if (pageSearchForm) {
            pageSearchForm.addEventListener('submit', (e) => {
                e.preventDefault();
                goToPageNumber(pageSearchInput.value, { suppressFocus: true });
            });
        }

        // Función reutilizable para cerrar todo y reiniciar
        function closeBook() {
            if (!book.classList.contains('open')) return;
            book.classList.remove('open');
            hint.innerText = "Haz clic en el libro para abrirlo";
            pages.forEach(p => p.classList.remove('flipped'));
            hideStarAndReset();
        }

        // Abrir y cerrar mediante la portada inicial
        coverGroup.addEventListener('click', () => {
            if (book.classList.contains('open')) {
                closeBook();
            } else {
                book.classList.add('open');
                hint.innerText = "Haz clic en las hojas para avanzar o retroceder";
            }
        });

        // Permitir cerrar el libro dándole a la contraportada trasera (cuando te quedas sin páginas)
        backCover.addEventListener('click', () => {
            closeBook();
        });

        // Control de los Flips de cada página
        pages.forEach((page) => {
            // ya son focusables (tabindex=0) para mejorar la reacción tras el toggle
            page.addEventListener('click', (e) => {
                e.stopPropagation();
                if (!book.classList.contains('open')) return;
                page.classList.toggle('flipped');
                // forzar foco para ayudar al navegador a recalcular el elemento bajo el cursor
                try { page.focus(); } catch (err) {}
                setTimeout(updateEndButton, 50);
            });

            // accesibilidad por teclado
            page.addEventListener('keydown', (e) => {
                if (!book.classList.contains('open')) return;
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    page.classList.toggle('flipped');
                    try { page.focus(); } catch (err) {}
                    setTimeout(updateEndButton, 50);
                }
            });
        });

        // Efecto Hover / Inclinación 3D (Solo cuando está cerrado)
        wrap.addEventListener('mousemove', (e) => {
            if (book.classList.contains('open')) return;
            // Ignorar movimientos cuando el puntero está sobre controles (p. ej. buscador)
            if (e.target && (e.target.closest && e.target.closest('.page-search'))) {
                // Restablecer a orientación por defecto mientras se interactúa con el buscador
                book.style.setProperty('--rx', `15deg`);
                book.style.setProperty('--ry', `-15deg`);
                return;
            }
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

        /* --- Botón y efectos: estrellas siempre activas y lluvia de rosas --- */
        const starBtn = document.getElementById('star-btn');
        let starFieldEl = null;
        let roseContainerEl = null;
        let roseIntervalId = null;
        let roseActive = false;

        function updateEndButton() {
            const allFlipped = Array.from(pages).every(p => p.classList.contains('flipped'));
            if (allFlipped && book.classList.contains('open')) {
                // Activar la lluvia automáticamente; no mostramos el botón
                startRoseRain();
                if (starBtn) {
                    starBtn.setAttribute('aria-pressed', 'true');
                    starBtn.innerText = 'Detener lluvia';
                }
            } else {
                // Detener la lluvia si volvemos atrás o cerramos
                stopRoseRain();
                if (starBtn) {
                    starBtn.setAttribute('aria-pressed', 'false');
                    starBtn.innerText = 'Lluvia de rosas';
                }
            }
        }

        function createStarField(count = 140) {
            if (starFieldEl) return starFieldEl;
            const container = document.createElement('div');
            container.id = 'starfield';
            container.className = 'starfield';
            for (let i = 0; i < count; i++) {
                const s = document.createElement('div');
                s.className = 'star';
                const x = Math.random() * 100;
                const y = Math.random() * 100;
                const size = (Math.random() * 2 + 0.6).toFixed(2);
                const dur = (Math.random() * 3 + 1).toFixed(2) + 's';
                const o = (Math.random() * 0.6 + 0.3).toFixed(2);
                s.style.left = x + '%';
                s.style.top = y + '%';
                s.style.setProperty('--s', `${Math.max(1, Math.round(size))}px`);
                s.style.setProperty('--dur', dur);
                s.style.setProperty('--o', o);
                s.style.animationDelay = (Math.random() * 5) + 's';
                container.appendChild(s);
            }
            document.body.appendChild(container);
            starFieldEl = container;
            return container;
        }

        function activateStarField() {
            if (!starFieldEl) createStarField();
            document.body.classList.add('starry-active');
        }

        function deactivateStarField() {
            document.body.classList.remove('starry-active');
            if (starFieldEl) {
                starFieldEl.remove();
                starFieldEl = null;
            }
        }

        function createRoseContainer() {
            if (roseContainerEl) return roseContainerEl;
            const container = document.createElement('div');
            container.id = 'rose-container';
            container.className = 'rose-container';
            document.body.appendChild(container);
            roseContainerEl = container;
            return container;
        }

        function spawnRose() {
            if (!roseContainerEl) createRoseContainer();
            const r = document.createElement('div');
            r.className = 'rose';
            const left = Math.random() * 100;
            const size = Math.round(Math.random() * 30 + 18);
            const duration = (Math.random() * 3 + 4).toFixed(2);
            const delay = (Math.random() * 0.5).toFixed(2);
            const rotation = Math.round(Math.random() * 360);
            const xShift = Math.round(Math.random() * 200 - 100);
            r.style.left = left + '%';
            r.style.width = size + 'px';
            r.style.height = size + 'px';
            r.style.setProperty('--dur', duration + 's');
            r.style.setProperty('--x', xShift + 'px');
            r.style.transform = `rotate(${rotation}deg)`;
            r.style.animationDelay = delay + 's';

            // Insertar <img> para poder aplicar mix-blend-mode y evitar el cuadro blanco
            const img = document.createElement('img');
            img.src = './roses.png';
            img.alt = '';
            img.className = 'rose-img';
            r.appendChild(img);

            roseContainerEl.appendChild(r);
            r.addEventListener('animationend', () => r.remove());
        }

        function startRoseRain(rate = 300) {
            if (roseActive) return;
            roseActive = true;
            createRoseContainer();
            for (let i = 0; i < 8; i++) spawnRose();
            roseIntervalId = setInterval(spawnRose, rate);
        }

        function stopRoseRain() {
            roseActive = false;
            if (roseIntervalId) {
                clearInterval(roseIntervalId);
                roseIntervalId = null;
            }
            if (roseContainerEl) {
                roseContainerEl.remove();
                roseContainerEl = null;
            }
        }

        function hideStarButton() {
            if (!starBtn) return;
            starBtn.classList.remove('visible');
            starBtn.setAttribute('hidden', '');
            starBtn.setAttribute('aria-pressed', 'false');
            starBtn.innerText = 'Lluvia de rosas';
        }

        function hideStarAndReset() {
            // Mantener estrellas activas; solo ocultar botón y parar rosas
            hideStarButton();
            stopRoseRain();
        }

        if (starBtn) {
            starBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                if (roseActive) {
                    stopRoseRain();
                    starBtn.setAttribute('aria-pressed', 'false');
                    starBtn.innerText = 'Lluvia de rosas';
                } else {
                    startRoseRain();
                    starBtn.setAttribute('aria-pressed', 'true');
                    starBtn.innerText = 'Detener lluvia';
                }
            });
        }

        // Comprobar estado después de cada flip
        pages.forEach(p => p.addEventListener('click', () => setTimeout(updateEndButton, 50)));

        // Cuando abres o cierras el libro
        coverGroup.addEventListener('click', () => setTimeout(updateEndButton, 350));

        // Estado inicial: activar estrellas por defecto
        createStarField();
        activateStarField();
        updateEndButton();

        // Fallback global pointer handler: si el click cae sobre la zona del libro
        // pero no sobre una `.page`, buscamos la página real bajo el cursor
        // y la volteamos. Esto corrige casos donde transforms/z-indexs hacen
        // que el navegador no entregue el click directamente a la página.
        document.addEventListener('pointerdown', (e) => {
            // solo nos interesa dentro del contenedor del libro
            if (!wrap.contains(e.target) && !book.contains(e.target)) return;
            if (!book.classList.contains('open')) return;

            // ignorar controles e overlays (botón estrellas, contenedor de rosas, y buscador)
            if (e.target.closest('#star-btn') || e.target.closest('#rose-container')) return;
            if (e.target.closest('.page-search') || e.target.closest('#page-search-form')) return;

            // Si todas las páginas están volteadas, cerramos SOLO si el click
            // fue en el lado derecho del libro para evitar cerrar cuando el
            // usuario intenta volver una página desde la izquierda.
            const allFlippedNow = Array.from(pages).every(p => p.classList.contains('flipped'));
            if (allFlippedNow) {
                const rectAll = wrap.getBoundingClientRect();
                const relXAll = e.clientX - rectAll.left;
                // Umbral: derecha del libro (solo cerrar si está en el 55% derecho)
                if (relXAll > rectAll.width * 0.55) {
                    e.preventDefault();
                    e.stopPropagation();
                    closeBook();
                    return;
                }
                // Si no fue en el lado derecho, no cerramos: permitimos navegación hacia atrás
            }

            // si el click ya fue sobre una página permitimos el handler normal
            if (e.target.closest('.page')) return;

            const elems = document.elementsFromPoint(e.clientX, e.clientY);
            for (const el of elems) {
                const p = el.closest('.page');
                if (p) {
                    e.preventDefault();
                    e.stopPropagation();
                    // Simular el flip cuando la página real está debajo
                    p.classList.toggle('flipped');
                    try { p.focus(); } catch (err) {}
                    setTimeout(updateEndButton, 50);
                    return;
                }
            }

            // Si no encontramos página bajo el cursor, pero el click fue
            // en la zona izquierda del libro, interpretarlo como petición
            // de volver a la portada (cerrar el libro).
            const rect = wrap.getBoundingClientRect();
            const relX = e.clientX - rect.left;
            // Umbral: izquierda del libro
            if (relX < rect.width * 0.45) {
                e.preventDefault();
                e.stopPropagation();
                closeBook();
                return;
            }
        }, { passive: false });

                // --- Modo móvil: vista única y navegación táctil ---
                let mobileMode = false;
                let singleViewEl = null;
                let mobileSequence = [];
                let mobileIndex = 0;
                const mobileQuery = window.matchMedia('(max-width: 600px)');

                function buildMobileSequence() {
                    mobileSequence = [];
                    // portada (front)
                    const coverFront = coverGroup.querySelector('.cover-front');
                    if (coverFront) mobileSequence.push(coverFront);
                    // todas las hojas (front/back) ordenadas por su número de página
                    const allSheets = Array.from(document.querySelectorAll('.sheet'))
                        .filter(s => s.querySelector('.page-num'))
                        .sort((a,b) => {
                            const an = parseInt(a.querySelector('.page-num').textContent) || 0;
                            const bn = parseInt(b.querySelector('.page-num').textContent) || 0;
                            return an - bn;
                        });
                    mobileSequence.push(...allSheets);
                }

                function showMobileIndex(i) {
                    if (!singleViewEl) return;
                    mobileIndex = Math.max(0, Math.min(i, mobileSequence.length - 1));
                    singleViewEl.innerHTML = '';
                    const node = mobileSequence[mobileIndex].cloneNode(true);
                    // remove transforms that could interfere
                    node.style.transform = 'none';
                    node.style.position = 'relative';
                    node.style.inset = '0';
                    node.style.width = '100%';
                    node.style.height = '100%';
                    singleViewEl.appendChild(node);

                    // Si llegamos al final, activar lluvia; si no, detener
                    if (mobileIndex === mobileSequence.length - 1) {
                        startRoseRain();
                    } else {
                        stopRoseRain();
                    }
                }

                function handleSingleTap(e) {
                    if (!singleViewEl) return;
                    const rect = singleViewEl.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    // zonas derecha/izquierda (márgenes centrales ignorados)
                    const leftZone = rect.width * 0.35;
                    const rightZone = rect.width * 0.65;
                    if (x > rightZone) {
                        // avanzar
                        if (mobileIndex < mobileSequence.length - 1) showMobileIndex(mobileIndex + 1);
                    } else if (x < leftZone) {
                        // retroceder
                        if (mobileIndex > 0) showMobileIndex(mobileIndex - 1);
                    }
                    e.preventDefault();
                    e.stopPropagation();
                }

                function enableMobileMode() {
                    if (mobileMode) return;
                    mobileMode = true;
                    document.body.classList.add('mobile-mode');
                    buildMobileSequence();
                    singleViewEl = document.createElement('div');
                    singleViewEl.className = 'single-view';
                    singleViewEl.addEventListener('pointerdown', handleSingleTap);
                    wrap.appendChild(singleViewEl);
                    showMobileIndex(0);
                }

                function disableMobileMode() {
                    if (!mobileMode) return;
                    mobileMode = false;
                    document.body.classList.remove('mobile-mode');
                    if (singleViewEl) {
                        singleViewEl.removeEventListener('pointerdown', handleSingleTap);
                        singleViewEl.remove();
                        singleViewEl = null;
                    }
                    stopRoseRain();
                }

                // Mobile single-view is disabled by default to preserve the two-page experience.
                // Responsive CSS will scale the book to fit smaller screens instead.
                // (If you want single-page mobile later, enable `enableMobileMode()` here.)
