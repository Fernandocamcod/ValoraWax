// script.js
document.addEventListener('DOMContentLoaded', function() {
    // ===== VARIABLES GLOBALES =====
    let currentQuestion = 0;
    let score = 0;
    let userAnswers = [];
    
    // ===== DATOS DE LA APLICACIÓN =====
    const valores = [
        {
            id: 1,
            nombre: "Respeto",
            categoria: "social",
            color: "#4361ee",
            descripcion: "El respeto es la consideración y valoración hacia los demás, sus derechos, opiniones y propiedades.",
            ejemplos: ["Escuchar atentamente cuando otros hablan", "Tratar a todos con educación", "Respetar las diferencias"],
            importancia: "Fundamental para la convivencia armónica en sociedad."
        },
        {
            id: 2,
            nombre: "Responsabilidad",
            categoria: "personal",
            color: "#7209b7",
            descripcion: "Cumplir con nuestros deberes y obligaciones de manera consciente y comprometida.",
            ejemplos: ["Hacer las tareas a tiempo", "Cumplir promesas", "Asumir consecuencias de nuestros actos"],
            importancia: "Desarrolla la confianza y la autonomía personal."
        },
        {
            id: 3,
            nombre: "Honestidad",
            categoria: "moral",
            color: "#f72585",
            descripcion: "Actuar con sinceridad, transparencia y veracidad en todas nuestras acciones.",
            ejemplos: ["Decir la verdad siempre", "No tomar lo que no es nuestro", "Ser transparente en nuestras intenciones"],
            importancia: "Base de la confianza en las relaciones humanas."
        },
        {
            id: 4,
            nombre: "Solidaridad",
            categoria: "social",
            color: "#4cc9f0",
            descripcion: "Apoyar y ayudar a quienes lo necesitan, mostrando empatía y compromiso.",
            ejemplos: ["Ayudar a un compañero con dificultades", "Participar en actividades comunitarias", "Apoyar causas justas"],
            importancia: "Fortalecimiento del tejido social y sentido de comunidad."
        },
        {
            id: 5,
            nombre: "Perseverancia",
            categoria: "personal",
            color: "#f8961e",
            descripcion: "Mantener el esfuerzo y la constancia para alcanzar nuestros objetivos.",
            ejemplos: ["Seguir intentando ante las dificultades", "No rendirse fácilmente", "Mantener la disciplina"],
            importancia: "Clave para el éxito personal y profesional."
        },
        {
            id: 6,
            nombre: "Tolerancia",
            categoria: "social",
            color: "#2a9d8f",
            descripcion: "Aceptar y respetar las diferencias de opinión, cultura, religión y formas de vida.",
            ejemplos: ["Escuchar opiniones diferentes", "Respetar diversas culturas", "Aceptar que no todos piensan igual"],
            importancia: "Esencial para la convivencia en sociedades diversas."
        },
        {
            id: 7,
            nombre: "Empatía",
            categoria: "social",
            color: "#e9c46a",
            descripcion: "Capacidad de ponerse en el lugar del otro y comprender sus sentimientos.",
            ejemplos: ["Escuchar activamente", "Mostrar comprensión", "Ofrecer apoyo emocional"],
            importancia: "Mejora las relaciones interpersonales y reduce conflictos."
        },
        {
            id: 8,
            nombre: "Gratitud",
            categoria: "personal",
            color: "#e76f51",
            descripcion: "Reconocer y agradecer las cosas buenas que recibimos de los demás.",
            ejemplos: ["Dar las gracias", "Reconocer el esfuerzo ajeno", "Valorar lo que tenemos"],
            importancia: "Fomenta relaciones positivas y bienestar emocional."
        },
        {
            id: 9,
            nombre: "Humildad",
            categoria: "moral",
            color: "#2a9d8f",
            descripcion: "Reconocer nuestras limitaciones y virtudes sin soberbia ni falsa modestia.",
            ejemplos: ["Aceptar errores", "Reconocer el mérito ajeno", "Aprender de los demás"],
            importancia: "Permite el crecimiento personal y las relaciones auténticas."
        },
        {
            id: 10,
            nombre: "Paciencia",
            categoria: "personal",
            color: "#8ac926",
            descripcion: "Capacidad de esperar con calma y tolerar las dificultades sin quejas.",
            ejemplos: ["Esperar turno pacíficamente", "Mantener la calma en situaciones difíciles", "No desesperarse"],
            importancia: "Reduce el estrés y mejora la toma de decisiones."
        },
        {
            id: 11,
            nombre: "Justicia",
            categoria: "moral",
            color: "#118ab2",
            descripcion: "Actuar con equidad y dar a cada quien lo que le corresponde.",
            ejemplos: ["Tratar a todos por igual", "Defender derechos", "Ser imparcial en decisiones"],
            importancia: "Base para una sociedad equitativa y ordenada."
        },
        {
            id: 12,
            nombre: "Cooperación",
            categoria: "social",
            color: "#9b5de5",
            descripcion: "Trabajar en equipo para lograr objetivos comunes.",
            ejemplos: ["Colaborar en proyectos grupales", "Compartir recursos", "Apoyar el trabajo en equipo"],
            importancia: "Multiplica los resultados y fortalece las relaciones."
        },
        // Nuevos valores agregados
        {
            id: 13,
            nombre: "Amistad",
            categoria: "social",
            color: "#ff9f43",
            descripcion: "Relación de afecto, respeto y confianza mutua entre personas.",
            ejemplos: ["Apoyar a amigos en dificultades", "Compartir momentos alegres", "Ser leal"],
            importancia: "Fomenta el apoyo emocional y social."
        },
        {
            id: 14,
            nombre: "Generosidad",
            categoria: "moral",
            color: "#00b894",
            descripcion: "Disposición a dar y compartir sin esperar nada a cambio.",
            ejemplos: ["Donar juguetes", "Ayudar a los necesitados", "Compartir conocimiento"],
            importancia: "Promueve la igualdad y el bienestar colectivo."
        },
        {
            id: 15,
            nombre: "Optimismo",
            categoria: "personal",
            color: "#fdcb6e",
            descripcion: "Actitud positiva ante la vida y las dificultades.",
            ejemplos: ["Ver oportunidades en desafíos", "Motivar a otros", "Mantener esperanza"],
            importancia: "Mejora la resiliencia y la salud mental."
        },
        {
            id: 16,
            nombre: "Integridad",
            categoria: "moral",
            color: "#6c5ce7",
            descripcion: "Coherencia entre lo que se piensa, dice y hace.",
            ejemplos: ["Cumplir promesas", "Ser honesto en todo", "Defender principios"],
            importancia: "Construye credibilidad y autoestima."
        },
        {
            id: 17,
            nombre: "Curiosidad",
            categoria: "personal",
            color: "#a29bfe",
            descripcion: "Interés por aprender y explorar nuevas cosas.",
            ejemplos: ["Preguntar sobre el mundo", "Leer libros nuevos", "Experimentar ideas"],
            importancia: "Fomenta el aprendizaje continuo."
        },
        {
            id: 18,
            nombre: "Compasión",
            categoria: "social",
            color: "#fab1a0",
            descripcion: "Sentir empatía y deseo de aliviar el sufrimiento ajeno.",
            ejemplos: ["Consolar a alguien triste", "Voluntariado", "Perdonar errores"],
            importancia: "Fortalece la humanidad y la conexión."
        }
    ];

    const quizQuestions = [
        {
            pregunta: "¿Qué valor demuestras cuando escuchas atentamente a un compañero que tiene una opinión diferente a la tuya?",
            opciones: ["Respeto", "Responsabilidad", "Honestidad", "Perseverancia"],
            respuestaCorrecta: 0,
            explicacion: "El respeto implica valorar y considerar las opiniones de los demás, incluso cuando son diferentes a las nuestras."
        },
        {
            pregunta: "Si encuentras una cartera con dinero en la calle y decides buscar al dueño para devolvérsela, ¿qué valor estás practicando?",
            opciones: ["Solidaridad", "Honestidad", "Tolerancia", "Cooperación"],
            respuestaCorrecta: 1,
            explicacion: "La honestidad consiste en actuar con integridad y devolver lo que no nos pertenece."
        },
        {
            pregunta: "Cuando continúas intentando resolver un problema difícil aunque te hayas equivocado varias veces, ¿qué valor demuestras?",
            opciones: ["Paciencia", "Perseverancia", "Gratitud", "Empatía"],
            respuestaCorrecta: 1,
            explicacion: "La perseverancia es mantener el esfuerzo constante a pesar de las dificultades o fracasos."
        },
        {
            pregunta: "¿Qué valor practicas cuando ayudas a un compañero que está teniendo dificultades con una tarea escolar?",
            opciones: ["Responsabilidad", "Solidaridad", "Justicia", "Humildad"],
            respuestaCorrecta: 1,
            explicacion: "La solidaridad implica apoyar y ayudar a quienes lo necesitan, mostrando empatía y compromiso."
        },
        {
            pregunta: "Si reconoces que te has equivocado y pides disculpas sinceramente, ¿qué valor estás demostrando?",
            opciones: ["Honestidad", "Humildad", "Respeto", "Tolerancia"],
            respuestaCorrecta: 1,
            explicacion: "La humildad nos permite reconocer nuestros errores y aprender de ellos."
        },
        // Nuevas preguntas agregadas
        {
            pregunta: "Compartir tus juguetes con otros niños demuestra qué valor?",
            opciones: ["Generosidad", "Justicia", "Paciencia", "Curiosidad"],
            respuestaCorrecta: 0,
            explicacion: "La generosidad es dar sin esperar nada a cambio."
        },
        {
            pregunta: "Mantener una actitud positiva ante los desafíos es un ejemplo de?",
            opciones: ["Optimismo", "Tolerancia", "Integridad", "Amistad"],
            respuestaCorrecta: 0,
            explicacion: "El optimismo ayuda a superar dificultades con esperanza."
        },
        {
            pregunta: "Sentir empatía por alguien que sufre y ayudarlo es?",
            opciones: ["Compasión", "Humildad", "Gratitud", "Cooperación"],
            respuestaCorrecta: 0,
            explicacion: "La compasión motiva a aliviar el sufrimiento ajeno."
        }
    ];

    // ===== FUNCIONES DE NAVEGACIÓN =====
    function initNavigation() {
        // Navegación entre secciones
        const navLinks = document.querySelectorAll('.nav-link');
        const sections = document.querySelectorAll('.section');
        
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                
                // Remover clase active de todos los enlaces y secciones
                navLinks.forEach(l => l.classList.remove('active'));
                sections.forEach(s => s.classList.remove('active'));
                
                // Agregar clase active al enlace clickeado
                this.classList.add('active');
                
                // Mostrar sección correspondiente
                const targetSection = this.getAttribute('data-section');
                document.getElementById(targetSection).classList.add('active');
                
                // Cerrar menú móvil si está abierto
                document.querySelector('.nav').classList.remove('active');
                document.querySelector('.menu-toggle').classList.remove('active');
            });
        });
        
        // Menú móvil
        const menuToggle = document.getElementById('menuToggle');
        const nav = document.querySelector('.nav');
        
        menuToggle.addEventListener('click', function() {
            nav.classList.toggle('active');
            this.classList.toggle('active');
        });
        
        // Botón "Comenzar Aprendizaje"
        document.getElementById('startLearning').addEventListener('click', function() {
            document.querySelector('.nav-link[data-section="valores"]').click();
        });
    }

    // ===== FUNCIONALIDAD DE LA SECCIÓN VALORES =====
    function initValoresSection() {
        const valuesContainer = document.getElementById('valuesContainer');
        const filterButtons = document.querySelectorAll('.filter-btn');
        
        // Cargar valores en la grid
        function loadValues(filter = 'all') {
            valuesContainer.innerHTML = '';
            
            const filteredValues = filter === 'all' 
                ? valores 
                : valores.filter(valor => valor.categoria === filter);
            
            filteredValues.forEach(valor => {
                const valueCard = document.createElement('div');
                valueCard.className = 'value-card';
                valueCard.innerHTML = `
                    <div class="value-header" style="background-color: ${valor.color}">
                        <i class="fas fa-${getValueIcon(valor.nombre)} fa-3x"></i>
                        <h3>${valor.nombre}</h3>
                    </div>
                    <div class="value-body">
                        <p>${valor.descripcion}</p>
                        <div class="value-tags">
                            <span class="value-tag" style="background-color: ${valor.color}20; color: ${valor.color}">
                                ${valor.categoria.charAt(0).toUpperCase() + valor.categoria.slice(1)}
                            </span>
                        </div>
                    </div>
                `;
                
                valueCard.addEventListener('click', () => openValueModal(valor));
                valuesContainer.appendChild(valueCard);
            });
        }
        
        // Filtrar valores
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                filterButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
                loadValues(this.getAttribute('data-filter'));
            });
        });
        
        // Cargar valores inicialmente
        loadValues();
    }
    
    function getValueIcon(valueName) {
        const icons = {
            'Respeto': 'handshake',
            'Responsabilidad': 'check-circle',
            'Honestidad': 'user-shield',
            'Solidaridad': 'hands-helping',
            'Perseverancia': 'trophy',
            'Tolerancia': 'users',
            'Empatía': 'heart',
            'Gratitud': 'thanks',
            'Humildad': 'user-friends',
            'Paciencia': 'clock',
            'Justicia': 'balance-scale',
            'Cooperación': 'people-carry',
            'Amistad': 'user-group',
            'Generosidad': 'gift',
            'Optimismo': 'sun',
            'Integridad': 'shield-alt',
            'Curiosidad': 'search',
            'Compasión': 'hands-heart'
        };
        return icons[valueName] || 'star';
    }
    
    function openValueModal(valor) {
        const modal = document.getElementById('valueModal');
        const modalBody = document.getElementById('modalBody');
        
        modalBody.innerHTML = `
            <div class="modal-header" style="background-color: ${valor.color}; color: white; padding: 2rem; text-align: center;">
                <i class="fas fa-${getValueIcon(valor.nombre)} fa-4x"></i>
                <h2>${valor.nombre}</h2>
            </div>
            <div class="modal-content" style="padding: 2rem;">
                <h3>Descripción</h3>
                <p>${valor.descripcion}</p>
                
                <h3>Importancia</h3>
                <p>${valor.importancia}</p>
                
                <h3>Ejemplos prácticos</h3>
                <ul>
                    ${valor.ejemplos.map(ejemplo => `<li>${ejemplo}</li>`).join('')}
                </ul>
                
                <div class="modal-actions" style="margin-top: 2rem; text-align: center;">
                    <button class="btn btn-primary" onclick="closeModal()">Cerrar</button>
                </div>
            </div>
        `;
        
        modal.style.display = 'flex';
    }
    
    function closeModal() {
        document.getElementById('valueModal').style.display = 'none';
    }

    // ===== FUNCIONALIDAD DE LA SECCIÓN ENSEÑANZAS =====
    function initEnsenanzasSection() {
        const tabButtons = document.querySelectorAll('.tab-btn');
        const tabPanels = document.querySelectorAll('.tab-panel');
        
        tabButtons.forEach(button => {
            button.addEventListener('click', function() {
                const targetTab = this.getAttribute('data-tab');
                
                // Remover active de todos los botones y paneles
                tabButtons.forEach(btn => btn.classList.remove('active'));
                tabPanels.forEach(panel => panel.classList.remove('active'));
                
                // Agregar active al botón clickeado
                this.classList.add('active');
                
                // Mostrar panel correspondiente
                document.getElementById(targetTab).classList.add('active');
            });
        });
        
        // Manejar botones de respuesta
        document.addEventListener('click', function(e) {
            if (e.target.classList.contains('show-answer-btn')) {
                const button = e.target;
                const answer = button.nextElementSibling;
                
                if (answer && answer.classList.contains('answer')) {
                    const isVisible = answer.style.display === 'block';
                    answer.style.display = isVisible ? 'none' : 'block';
                    button.textContent = isVisible ? 'Ver respuesta sugerida' : 'Ocultar respuesta';
                    
                    if (!isVisible) {
                        answer.style.opacity = '0';
                        answer.style.transform = 'translateY(-10px)';
                        
                        setTimeout(() => {
                            answer.style.opacity = '1';
                            answer.style.transform = 'translateY(0)';
                        }, 50);
                    }
                }
            }
        });
        
        // Inicializar reflexiones interactivas
        initReflexiones();
    }

    function initReflexiones() {
        const reflectionValue = document.getElementById('reflectionValue');
        const reflectionText = document.getElementById('reflectionText');
        const saveButton = document.getElementById('saveReflection');
        const reflectionList = document.getElementById('reflectionList');
        
        // Cargar opciones de valores
        valores.forEach(valor => {
            const option = document.createElement('option');
            option.value = valor.nombre;
            option.textContent = valor.nombre;
            reflectionValue.appendChild(option);
        });
        
        // Cargar reflexiones guardadas
        const savedReflections = JSON.parse(localStorage.getItem('reflexiones') || '[]');
        renderReflections(savedReflections);
        
        // Guardar reflexión
        saveButton.addEventListener('click', function() {
            const value = reflectionValue.value;
            const text = reflectionText.value.trim();
            if (value && text) {
                const newReflection = { value, text, date: new Date().toLocaleString() };
                savedReflections.push(newReflection);
                localStorage.setItem('reflexiones', JSON.stringify(savedReflections));
                renderReflections(savedReflections);
                reflectionText.value = '';
                reflectionValue.value = '';
            } else {
                alert('Selecciona un valor y escribe tu reflexión.');
            }
        });
        
        function renderReflections(reflections) {
            reflectionList.innerHTML = '';
            reflections.forEach(ref => {
                const div = document.createElement('div');
                div.className = 'reflection-card';
                div.innerHTML = `
                    <h4>${ref.value} - ${ref.date}</h4>
                    <p>${ref.text}</p>
                `;
                reflectionList.appendChild(div);
            });
        }
    }

    // ===== FUNCIONALIDAD DE LA SECCIÓN EVALUACIÓN =====
    function initEvaluacionSection() {
        const quizContent = document.getElementById('quizContent');
        const quizResults = document.getElementById('quizResults');
        const totalQuestions = document.getElementById('totalQuestions');
        
        totalQuestions.textContent = quizQuestions.length;
        
        function loadQuestion() {
            if (currentQuestion >= quizQuestions.length) {
                showResults();
                return;
            }
            
            const question = quizQuestions[currentQuestion];
            quizContent.innerHTML = `
                <div class="question">
                    <h3>${question.pregunta}</h3>
                </div>
                <div class="options">
                    ${question.opciones.map((opcion, index) => `
                        <div class="option" data-index="${index}">
                            ${opcion}
                        </div>
                    `).join('')}
                </div>
                <div class="quiz-actions" style="margin-top: 2rem; text-align: center;">
                    <button class="btn btn-primary" id="submitAnswer">Enviar respuesta</button>
                </div>
                <div id="feedback" style="margin-top: 1rem; display: none;"></div>
            `;
            
            updateProgress();
            
            // Agregar event listeners a las opciones
            document.querySelectorAll('.option').forEach(option => {
                option.addEventListener('click', function() {
                    document.querySelectorAll('.option').forEach(opt => opt.classList.remove('selected'));
                    this.classList.add('selected');
                    userAnswers[currentQuestion] = parseInt(this.getAttribute('data-index'));
                });
            });
            
            // Botón enviar respuesta
            document.getElementById('submitAnswer').addEventListener('click', function() {
                if (userAnswers[currentQuestion] !== undefined) {
                    const feedback = document.getElementById('feedback');
                    feedback.style.display = 'block';
                    feedback.innerHTML = `
                        <p>${question.explicacion}</p>
                        <button class="btn btn-primary" id="nextQuestion">${currentQuestion === quizQuestions.length - 1 ? 'Ver resultados' : 'Siguiente pregunta'}</button>
                    `;
                    document.getElementById('nextQuestion').addEventListener('click', () => {
                        currentQuestion++;
                        loadQuestion();
                    });
                } else {
                    alert('Selecciona una respuesta.');
                }
            });
        }
        
        function showResults() {
            score = 0;
            quizQuestions.forEach((question, index) => {
                if (userAnswers[index] === question.respuestaCorrecta) {
                    score++;
                }
            });
            
            const percentage = Math.round((score / quizQuestions.length) * 100);
            
            quizContent.style.display = 'none';
            quizResults.style.display = 'block';
            quizResults.innerHTML = `
                <h3>Resultados del Quiz</h3>
                <div class="score-circle" style="width: 150px; height: 150px; border-radius: 50%; background: conic-gradient(var(--primary) ${percentage}%, var(--gray-light) 0); display: flex; align-items: center; justify-content: center; margin: 2rem auto; position: relative;">
                    <div style="width: 120px; height: 120px; background: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-direction: column;">
                        <span style="font-size: 2rem; font-weight: bold;">${percentage}%</span>
                        <span style="font-size: 0.8rem;">${score}/${quizQuestions.length}</span>
                    </div>
                </div>
                <p>${getResultMessage(percentage)}</p>
                <div class="results-actions" style="margin-top: 2rem;">
                    <button class="btn btn-primary" id="restartQuiz">Intentar de nuevo</button>
                </div>
            `;
            
            document.getElementById('restartQuiz').addEventListener('click', restartQuiz);
        }
        
        function getResultMessage(percentage) {
            if (percentage >= 90) return '¡Excelente! Demuestras un gran entendimiento de los valores.';
            if (percentage >= 70) return '¡Muy bien! Tienes un buen conocimiento de los valores.';
            if (percentage >= 50) return 'Bien, pero puedes mejorar. Sigue aprendiendo sobre los valores.';
            return 'No te rindas. Sigue practicando y aprendiendo sobre los valores.';
        }
        
        function restartQuiz() {
            currentQuestion = 0;
            score = 0;
            userAnswers = [];
            quizContent.style.display = 'block';
            quizResults.style.display = 'none';
            loadQuestion();
        }
        
        function updateProgress() {
            const progress = ((currentQuestion + 1) / quizQuestions.length) * 100;
            document.getElementById('quizProgress').style.width = `${progress}%`;
            document.getElementById('currentQuestion').textContent = currentQuestion + 1;
        }
        
        // Inicializar quiz
        loadQuestion();
    }

    // ===== FUNCIONALIDAD DE LA SECCIÓN JUEGOS =====
    function initJuegosSection() {
        const gameButtons = document.querySelectorAll('[data-game]');
        const gameArea = document.getElementById('gameArea');
        
        gameButtons.forEach(button => {
            button.addEventListener('click', function() {
                const gameType = this.getAttribute('data-game');
                loadGame(gameType);
            });
        });
        
        function loadGame(gameType) {
            gameArea.innerHTML = '';
            switch(gameType) {
                case 'memory':
                    loadMemoryGame();
                    break;
                case 'sorting':
                    loadSortingGame();
                    break;
                case 'riddles':
                    loadRiddlesGame();
                    break;
            }
        }
        
        function loadMemoryGame() {
            const selectedValues = valores.slice(0, 8); // Más valores para más tarjetas
            const cards = [...selectedValues.map(v => ({ type: 'value', content: v.nombre, id: v.id })),
                           ...selectedValues.map(v => ({ type: 'description', content: v.descripcion, id: v.id }))];
            cards.sort(() => Math.random() - 0.5);
        
            gameArea.innerHTML = `
                <h3>Memoria de Valores</h3>
                <p>Encuentra las parejas. Intentos: <span id="memoryAttempts">0</span></p>
                <div class="memory-board">
                    ${cards.map((card, index) => `
                        <div class="memory-card" data-id="${card.id}" data-type="${card.type}" data-index="${index}">
                            <div class="memory-card-inner">
                                <div class="memory-card-front"></div>
                                <div class="memory-card-back">${card.content}</div>
                            </div>
                        </div>
                    `).join('')}
                </div>
                <p class="game-message" id="memoryMessage"></p>
                <button class="btn btn-primary" id="restartMemory" style="display: none;">Reiniciar</button>
            `;
        
            let flippedCards = [];
            let matchedPairs = 0;
            let attempts = 0;
            const totalPairs = selectedValues.length;
        
            document.querySelectorAll('.memory-card').forEach(card => {
                card.addEventListener('click', function() {
                    if (flippedCards.length < 2 && !this.classList.contains('flipped')) {
                        this.classList.add('flipped');
                        flippedCards.push(this);
        
                        if (flippedCards.length === 2) {
                            attempts++;
                            document.getElementById('memoryAttempts').textContent = attempts;
                            const [card1, card2] = flippedCards;
                            const id1 = card1.getAttribute('data-id');
                            const id2 = card2.getAttribute('data-id');
        
                            if (id1 === id2) {
                                matchedPairs++;
                                document.getElementById('memoryMessage').textContent = '¡Par encontrado!';
                                flippedCards = [];
                                if (matchedPairs === totalPairs) {
                                    document.getElementById('memoryMessage').textContent = '¡Ganaste! Intentos: ' + attempts;
                                    document.getElementById('restartMemory').style.display = 'block';
                                }
                            } else {
                                document.getElementById('memoryMessage').textContent = 'No coinciden.';
                                setTimeout(() => {
                                    flippedCards.forEach(c => c.classList.remove('flipped'));
                                    flippedCards = [];
                                    document.getElementById('memoryMessage').textContent = '';
                                }, 1000);
                            }
                        }
                    }
                });
            });
            
            document.getElementById('restartMemory').addEventListener('click', loadMemoryGame);
        }
        
        function loadSortingGame() {
            const categories = ['social', 'personal', 'moral'];
            const selectedValues = valores.slice(0, 12); // Más valores
        
            gameArea.innerHTML = `
                <h3>Clasifica los Valores</h3>
                <p>Arrastra cada valor a su categoría.</p>
                <div class="sorting-game">
                    <div class="categories">
                        ${categories.map(cat => `
                            <div class="category" data-category="${cat}">
                                <h4>${cat.charAt(0).toUpperCase() + cat.slice(1)}</h4>
                                <div class="drop-zone"></div>
                            </div>
                        `).join('')}
                    </div>
                    <div class="values-to-sort">
                        ${selectedValues.map(val => `
                            <div class="value-item" draggable="true" data-value-id="${val.id}" data-category="${val.categoria}">
                                ${val.nombre}
                            </div>
                        `).join('')}
                    </div>
                    <p class="game-message" id="sortingMessage"></p>
                    <button class="btn btn-primary" id="restartSorting">Reiniciar</button>
                </div>
            `;
        
            const valueItems = document.querySelectorAll('.value-item');
            const dropZones = document.querySelectorAll('.drop-zone');
        
            valueItems.forEach(item => {
                item.addEventListener('dragstart', function(e) {
                    e.dataTransfer.setData('text/plain', this.getAttribute('data-value-id'));
                });
            });
        
            dropZones.forEach(zone => {
                zone.addEventListener('dragover', function(e) {
                    e.preventDefault();
                });
        
                zone.addEventListener('drop', function(e) {
                    e.preventDefault();
                    const valueId = e.dataTransfer.getData('text/plain');
                    const valueItem = document.querySelector(`.value-item[data-value-id="${valueId}"]`);
                    const correctCategory = valueItem.getAttribute('data-category');
                    const targetCategory = this.parentElement.getAttribute('data-category');
        
                    if (correctCategory === targetCategory) {
                        this.appendChild(valueItem);
                        document.getElementById('sortingMessage').textContent = '¡Correcto!';
                        checkSortingGameCompletion();
                    } else {
                        document.getElementById('sortingMessage').textContent = 'Incorrecto. Intenta de nuevo.';
                    }
                });
            });
        
            function checkSortingGameCompletion() {
                const remainingValues = document.querySelectorAll('.values-to-sort .value-item');
                if (remainingValues.length === 0) {
                    document.getElementById('sortingMessage').textContent = '¡Ganaste!';
                }
            }
            
            document.getElementById('restartSorting').addEventListener('click', loadSortingGame);
        }
        
        function loadRiddlesGame() {
            const riddles = [
                {
                    riddle: "Soy un valor que te hace escuchar y valorar a todos por igual, incluso si piensan diferente. ¿Quién soy?",
                    answer: "Respeto",
                    options: ["Respeto", "Honestidad", "Perseverancia", "Solidaridad"]
                },
                {
                    riddle: "Me practicas cuando devuelves algo que no es tuyo, como una cartera perdida. ¿Quién soy?",
                    answer: "Honestidad",
                    options: ["Honestidad", "Tolerancia", "Responsabilidad", "Empatía"]
                },
                {
                    riddle: "Soy el valor que te ayuda a no rendirte aunque las cosas sean difíciles. ¿Quién soy?",
                    answer: "Perseverancia",
                    options: ["Perseverancia", "Gratitud", "Justicia", "Cooperación"]
                },
                // Nuevas adivinanzas
                {
                    riddle: "Compartir sin esperar nada a cambio es mi esencia. ¿Quién soy?",
                    answer: "Generosidad",
                    options: ["Generosidad", "Amistad", "Optimismo", "Compasión"]
                },
                {
                    riddle: "Veo lo positivo en cada situación. ¿Quién soy?",
                    answer: "Optimismo",
                    options: ["Optimismo", "Integridad", "Curiosidad", "Humildad"]
                },
                {
                    riddle: "Siento el dolor ajeno y ayudo a aliviarlo. ¿Quién soy?",
                    answer: "Compasión",
                    options: ["Compasión", "Tolerancia", "Gratitud", "Justicia"]
                }
            ];
        
            let currentRiddle = 0;
            let riddleScore = 0;
        
            function loadRiddle() {
                const riddle = riddles[currentRiddle];
                gameArea.innerHTML = `
                    <h3>Adivinanzas de Valores</h3>
                    <p>Puntuación: <span id="riddleScore">${riddleScore}</span> / ${riddles.length}</p>
                    <p>${riddle.riddle}</p>
                    <div class="riddle-options">
                        ${riddle.options.map((option, index) => `
                            <button class="btn btn-outline riddle-option" data-index="${index}">${option}</button>
                        `).join('')}
                    </div>
                    <p class="game-message" id="riddleMessage"></p>
                    <button class="btn btn-primary" id="nextRiddle" style="display: none; margin-top: 1rem;">Siguiente</button>
                `;
        
                document.querySelectorAll('.riddle-option').forEach(button => {
                    button.addEventListener('click', function() {
                        const selected = this.textContent;
                        const message = document.getElementById('riddleMessage');
                        if (selected === riddle.answer) {
                            message.textContent = '¡Correcto!';
                            riddleScore++;
                            document.getElementById('riddleScore').textContent = riddleScore;
                        } else {
                            message.textContent = 'Incorrecto.';
                        }
                        document.getElementById('nextRiddle').style.display = 'block';
                    });
                });
        
                document.getElementById('nextRiddle').addEventListener('click', () => {
                    currentRiddle++;
                    if (currentRiddle < riddles.length) {
                        loadRiddle();
                    } else {
                        gameArea.innerHTML = `
                            <h3>Adivinanzas de Valores</h3>
                            <p>¡Terminaste! Puntuación: ${riddleScore} / ${riddles.length}</p>
                            <button class="btn btn-primary" id="restartRiddles">Jugar de nuevo</button>
                        `;
                        document.getElementById('restartRiddles').addEventListener('click', () => {
                            currentRiddle = 0;
                            riddleScore = 0;
                            loadRiddle();
                        });
                    }
                });
            }
        
            loadRiddle();
        }
    }

    // ===== FUNCIONALIDAD DE MULTIMEDIA MODAL =====
    document.getElementById('openMultimediaModal').addEventListener('click', function() {
        document.getElementById('multimediaModal').style.display = 'flex';
    });

    window.closeMultimediaModal = function() {
        document.getElementById('multimediaModal').style.display = 'none';
    };

    // ===== ANIMACIONES Y EFECTOS =====
    function initAnimations() {
        // Animación de números en estadísticas
        const statNumbers = document.querySelectorAll('.stat-number');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateNumber(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        });
        
        statNumbers.forEach(stat => observer.observe(stat));
        
        function animateNumber(element) {
            const target = parseInt(element.getAttribute('data-target'));
            const duration = 2000;
            const step = target / (duration / 16);
            let current = 0;
            
            const timer = setInterval(() => {
                current += step;
                if (current >= target) {
                    element.textContent = target;
                    clearInterval(timer);
                } else {
                    element.textContent = Math.floor(current);
                }
            }, 16);
        }
        
        // Efectos hover en tarjetas
        const cards = document.querySelectorAll('.value-card, .feature-card, .game-card');
        cards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-5px)';
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0)';
            });
        });
    }

    // ===== INICIALIZACIÓN =====
    function init() {
        initNavigation();
        initValoresSection();
        initEnsenanzasSection();
        initEvaluacionSection();
        initJuegosSection();
        initAnimations();
        
        // Cerrar modals al hacer clic fuera
        document.getElementById('valueModal').addEventListener('click', function(e) {
            if (e.target === this) {
                closeModal();
            }
        });
        
        document.getElementById('multimediaModal').addEventListener('click', function(e) {
            if (e.target === this) {
                closeMultimediaModal();
            }
        });
        
        // Cerrar con Escape
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                closeModal();
                closeMultimediaModal();
            }
        });
    }

    // ===== INICIAR APLICACIÓN =====
    init();
});

// Hacer funciones globales
window.closeModal = function() {
    document.getElementById('valueModal').style.display = 'none';
};