document.addEventListener('DOMContentLoaded', () => {
    // 1. Referencias de elementos clave
    const openModalBtn = document.querySelector('#tareas-emergente');
    const pendientesContainer = document.querySelector('#pendientes-container');
    const realizadasContainer = document.querySelector('#realizadas-container');
    const customCursor = document.querySelector('.custom-cursor'); // 🌟 NUEVO: Referencia al cursor personalizado 🌟

    // Selectores de Contadores
    const pendientesCountSpan = document.querySelector('#pendientes-count');
    const realizadasCountSpan = document.querySelector('#realizadas-count');

    // Inicializar contadores: cuenta las tareas iniciales en el HTML
    let pendientesCount = pendientesContainer.querySelectorAll('p').length;
    let realizadasCount = 0;

    // --- FUNCIONES DE LÓGICA DE TAREAS ---

    // Función para actualizar AMBOS contadores
    const updateCounts = () => {
        pendientesCountSpan.textContent = pendientesCount;
        realizadasCountSpan.textContent = realizadasCount;
    };

    // FUNCIÓN PARA DAR CLICK EN CUALQUIER TAREA 
    const handleTaskClick = (event) => {
        const tarea = event.target;
        if (tarea.tagName !== 'P' || !tarea.classList.contains('tarea-item')) return;

        if (tarea.parentElement === pendientesContainer) {
            // Tarea PENDIENTE -> REALIZADA
            markAsDone(tarea);
        } else if (tarea.parentElement === realizadasContainer) {
            // Tarea REALIZADA -> PENDIENTE
            markAsPending(tarea);
        }
    };

    // Función para marcar como realizada (Pendiente -> Realizada)
    const markAsDone = (tarea) => {
        realizadasContainer.appendChild(tarea);
        tarea.classList.add('realizada');

        pendientesCount--;
        realizadasCount++;
        updateCounts();
    };

    // NUEVA FUNCIÓN para marcar como pendiente (Realizada -> Pendiente) 
    const markAsPending = (tarea) => {
        pendientesContainer.appendChild(tarea);
        tarea.classList.remove('realizada');

        realizadasCount--;
        pendientesCount++;
        updateCounts();
    };

    // Función para agregar una tarea en la ventana emergente que es con el prompt
    const addNewTask = () => {
        const tareaText = prompt('Descripción:');

        if (tareaText && tareaText.trim() !== '') {
            const prioridadValue = prompt('Prioridad (Alta, Media, Baja):');

            /*en la ventana emergente aquí si el usuario no escribe la prioridad, sera baja por defecto*/
            let prioridadNormalizada = 'baja';
            if (prioridadValue) {
                const lowerCasePriority = prioridadValue.trim().toLowerCase();
                if (['alta', 'media', 'baja'].includes(lowerCasePriority)) {
                    prioridadNormalizada = lowerCasePriority;
                }
            }

            const nuevaTarea = document.createElement('p');
            const prioridadDisplay = prioridadNormalizada.charAt(0).toUpperCase() + prioridadNormalizada.slice(1);

            nuevaTarea.textContent = `${tareaText.trim()} - Prioridad: ${prioridadDisplay}`;

            nuevaTarea.classList.add('tarea-item');
            nuevaTarea.setAttribute('data-prioridad', prioridadNormalizada);

            pendientesContainer.appendChild(nuevaTarea);

            pendientesCount++;
            updateCounts();
        }
    };

    // --- LÓGICA DEL BOTÓN Y EVENTOS ---
    openModalBtn.addEventListener('click', addNewTask);
    pendientesContainer.addEventListener('click', handleTaskClick);
    realizadasContainer.addEventListener('click', handleTaskClick);

    // Inicializar contadores al cargar la página
    updateCounts();

    //  NUEVO: Lógica para el cursor personalizado 
    document.addEventListener('mousemove', (e) => {
        if (customCursor) { // Asegúrate de que el elemento exista
            customCursor.style.left = `${e.clientX}px`;
            customCursor.style.top = `${e.clientY}px`;
            customCursor.style.opacity = 1; // Hacerlo visible al mover el mouse
        }
    });

    document.addEventListener('mouseleave', () => {
        if (customCursor) {
            customCursor.style.opacity = 0; // Ocultar el cursor si el mouse sale de la ventana
        }
    });
});