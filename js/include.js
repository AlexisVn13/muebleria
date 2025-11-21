// js/include.js
// Función para incluir componentes HTML

function includeHTML() {
    const includes = document.querySelectorAll('[data-include]');
    
    includes.forEach(async (el) => {
        const file = el.getAttribute('data-include');
        
        if (file) {
            try {
                const response = await fetch(file);
                
                if (response.ok) {
                    const html = await response.text();
                    el.innerHTML = html;
                } else {
                    el.innerHTML = 'Error al cargar el componente';
                }
            } catch (error) {
                console.error('Error:', error);
                el.innerHTML = 'Error al cargar el componente';
            }
        }
        
        // Remover el atributo después de incluir
        el.removeAttribute('data-include');
    });
}

// Ejecutar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', includeHTML);