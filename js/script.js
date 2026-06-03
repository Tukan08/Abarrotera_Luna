window.onbeforeunload = function () {
  window.scrollTo(0, 0);
};

document.body.classList.add('js-enabled');

const observerOptions = {
  threshold: 0.15
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, observerOptions);

document.querySelectorAll('.content-section').forEach(section => {
  observer.observe(section);
});

document.getElementById('contact-form').addEventListener('submit', function(event) {
  event.preventDefault();
  
  const btn = this.querySelector('button');
  const originalText = btn.innerText;
  const thanksMsg = document.getElementById('thanks-message');
  
  btn.innerText = 'Enviando...';
  btn.disabled = true;

  setTimeout(() => {
    btn.style.backgroundColor = '#28a745';
    btn.innerText = '¡Enviado con éxito!';
    thanksMsg.style.display = 'block';
    
    setTimeout(() => {
      this.reset();
      btn.disabled = false;
      btn.innerText = originalText;
      btn.style.backgroundColor = '';
      thanksMsg.style.display = 'none';
    }, 3000);
  }, 1500);
});

window.addEventListener('scroll', () => {
  const header = document.querySelector('header');
  if (window.scrollY > 50) {
    header.style.padding = '5px 8%';
  } else {
    header.style.padding = '15px 8%';
  }
});

function showLegal(tipo) {
  const modal = document.getElementById('legal-modal');
  const title = document.getElementById('legal-title');
  const body = document.getElementById('legal-body');

  const textos = {
    'terminos': {
      titulo: 'Términos y Ayuda',
      contenido: 'Bienvenido a Abarrotes LUNA. Los precios mostrados en tienda física pueden variar sin previo aviso. Para ayuda con productos específicos o devoluciones, por favor presenta tu ticket de compra directamente en mostrador. No vendemos alcohol a menores de 18 años.'
    },
    'privacidad': {
      titulo: 'Política de Privacidad',
      contenido: 'En Abarrotes y Cerveza LUNA, valoramos tu privacidad. Los datos recolectados en este formulario (nombre y correo) se utilizan exclusivamente para dar seguimiento a tus dudas o comentarios y no serán compartidos con empresas externas bajo ninguna circunstancia.'
    }
  };

  if (textos[tipo]) {
    title.innerText = textos[tipo].titulo;
    body.innerText = textos[tipo].contenido;
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  }
}

function closeLegal() {
  const modal = document.getElementById('legal-modal');
  modal.style.display = 'none';
  document.body.style.overflow = 'auto';
}

window.addEventListener('click', (event) => {
  const modal = document.getElementById('legal-modal');
  if (event.target === modal) {
    closeLegal();
  }
});