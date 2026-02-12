// Seleccionar elementos del DOM
const campoTexto = document.querySelector('.campoTexto');
const boton = document.querySelector('.boton');
const tbody = document.querySelector('tbody');

// Array para almacenar las tareas
let tareas = [];

// Función para agregar tarea
function agregarTarea() {
    const textoTarea = campoTexto.value.trim();
    
    if (textoTarea === '') {
        alert('Por favor, escribe una tarea');
        return;
    }
    
    // Crear objeto de tarea
    const tarea = {
        id: Date.now(),
        texto: textoTarea
    };
    
    // Agregar al array
    tareas.push(tarea);
    
    // Limpiar el campo de texto
    campoTexto.value = '';
    
    // Renderizar las tareas
    renderizarTareas();
}

// Función para editar tarea
function editarTarea(id) {
    const tarea = tareas.find(t => t.id === id);
    
    if (tarea) {
        const nuevoTexto = prompt('Edita la tarea:', tarea.texto);
        
        if (nuevoTexto !== null && nuevoTexto.trim() !== '') {
            tarea.texto = nuevoTexto.trim();
            renderizarTareas();
        }
    }
}

// Función para eliminar tarea
function eliminarTarea(id) {
    tareas = tareas.filter(t => t.id !== id);
    renderizarTareas();
}

// Función para renderizar todas las tareas
function renderizarTareas() {
    tbody.innerHTML = '';
    
    tareas.forEach(tarea => {
        const tr = document.createElement('tr');
        
        tr.innerHTML = `
            <td style="width: 90%;">${tarea.texto}</td>
            <td><span style="cursor: pointer;" onclick="editarTarea(${tarea.id})">📝</span></td>
            <td><span style="cursor: pointer;" onclick="eliminarTarea(${tarea.id})">❌</span></td>
        `;
        
        tbody.appendChild(tr);
    });
}

// Event Listeners
boton.addEventListener('click', agregarTarea);

// Permitir agregar tarea con Enter
campoTexto.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        agregarTarea();
    }
});

// Renderizar tareas iniciales (vacío al inicio)
renderizarTareas();