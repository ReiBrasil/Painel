// Lista de senhas para demonstração
const allPasswords = [
    "ALERGOLOGISTA", "ANGIOLOGIA", "CABEÇA E PESCOÇO", "CARDIOLOGIA", "CIRURGIÃO GERAL", "CIRURGIÃO PLASTICO", "CLÍNICO GERAL", "DENSITOMETRIA", "DERMATOLOGISTA",
    "ECOCARDIOGRAMA", "ELETROENCEFALOGRAMA", "ELETROCARDIOGRAMA", "ENDOCRINOLOGIA", "EXAMES CARDIOLOGICOS", "GASTROLOGISTA", "GERIATRIA", "GINECOLOGIA", "MASTOLOGISTA", "MAMOGRAFIA", "MAPA / HOLTER", "NEUROLOGISTA",
    "NUTRIÇÃO", "OTORRINO", "PEDIATRIA", "PNEUMOLOGIA", "PSICOLOGIA", "PSICOPEDAGOGIA", "PSIQUIATRA", "PROCTOLOGISTA", "PUNÇÃO", "RAIOS-X", "REUMATOLOGISTA", "ULTRASSONOGRAFIA 1", "ULTRASSONAGRAFIA 2", "UROFLUXUMETRIA", "TESTE ERGOMÉTRICO"
];

let currentPage = 0;
const passwordsPerPage = 9;
let selectedPassword = null;

// Contadores por tipo
const passwordCounts = {
    preferencial: {},
    naoPreferencial: {}
};

// Abreviações para exibição no painel de seleção
const shortNames = {
    "ALERGOLOGISTA": "AL",
    "ANGIOLOGIA": "AG",
    "CABEÇA E PESCOÇO": "CEP",
    "CARDIOLOGIA": "CR",
    "CIRURGIÃO GERAL": "CG",
    "CIRURGIÃO PLASTICO": "CP",
    "CLÍNICO GERAL": "CL",
    "DENSITOMETRIA": "DEN",
    "DERMATOLOGISTA": "DR",
    "ECOCARDIOGRAMA": "ECO",
    "ELETROENCEFALOGRAMA": "EEG",
    "ELETROCARDIOGRAMA": "ECG",
    "ENDOCRINOLOGIA": "ED",
    "EXAMES CARDIOLOGICOS": "EXC",
    "GASTROLOGISTA": "GAT",
    "GERIATRIA": "GR",
    "GINECOLOGIA": "GN",
    "MASTOLOGISTA": "MS",
    "MAMOGRAFIA": "MG",
    "MAPA / HOLTER": "MH",
    "NEUROLOGISTA": "NEU",
    "NUTRIÇÃO": "NT",
    "OTORRINO": "OT",
    "PEDIATRIA": "PD",
    "PNEUMOLOGIA": "PN",
    "PSICOLOGIA": "PS",
    "PSICOPEDAGOGIA": "PDG",
    "PSIQUIATRA": "PSQ",
    "PROCTOLOGISTA": "PR",
    "PUNÇÃO": "PUC",
    "RAIOS-X": "RX",
    "REUMATOLOGISTA": "RM",
    "ULTRASSONOGRAFIA 1": "USG1",
    "ULTRASSONAGRAFIA 2": "USG2",
    "UROFLUXUMETRIA": "UFX",
    "TESTE ERGOMÉTRICO": "TES"
};

// Atualiza as senhas exibidas
function updatePasswordGrid() {
    const startIndex = currentPage * passwordsPerPage;
    const endIndex = startIndex + passwordsPerPage;
    const passwordsToDisplay = allPasswords.slice(startIndex, endIndex);

    const grid = document.getElementById("passwordGrid");
    grid.innerHTML = "";

    passwordsToDisplay.forEach(password => {
        const passwordElement = document.createElement("div");
        passwordElement.classList.add("password");
        passwordElement.textContent = password;
        passwordElement.setAttribute('role', 'button');
        passwordElement.setAttribute('tabindex', '0');

        passwordElement.onclick = () => selectPassword(password);

        grid.appendChild(passwordElement);
    });

    updatePaginationDots(); // Atualiza bolinhas de página
}

// Seleciona senha
function selectPassword(password) {
    selectedPassword = password;
    const shortVersion = shortNames[password] || password;
    document.getElementById("selectedPassword").textContent = `Senha selecionada: ${shortVersion}`;
    document.getElementById("passwordNumber").textContent = '';
    document.getElementById("passwordGrid").classList.add("hidden");
    document.getElementById("passwordSelection").classList.remove("hidden");
    document.getElementById("paginationLateral").classList.add("hidden");

    const passwordElements = document.querySelectorAll('.password');
    passwordElements.forEach(elem => {
        elem.classList.toggle('selected', elem.textContent === password);
    });
}

// Marcar como preferencial ou não preferencial
function selectType(type) {
    if (!selectedPassword) return;

    if (!passwordCounts[type][selectedPassword]) {
        passwordCounts[type][selectedPassword] = 1;
    } else {
        passwordCounts[type][selectedPassword]++;
    }

    const countFormatted = String(passwordCounts[type][selectedPassword]).padStart(3, '0');
    const shortVersion = shortNames[selectedPassword] || selectedPassword;
    const displayText = type === 'preferencial' ? `${shortVersion}P ${countFormatted}` : `${shortVersion} ${countFormatted}`;
    const tipoTexto = type === 'preferencial' ? 'Preferencial' : 'Não Preferencial';

    document.getElementById("selectedPassword").textContent = `Senha ${shortVersion} marcada como ${tipoTexto}`;
    document.getElementById("passwordNumber").textContent = displayText;

    setTimeout(() => {
        backToPasswords();
    }, 3000);
}

// Voltar para seleção
function backToPasswords() {
    document.getElementById("passwordSelection").classList.add("hidden");
    document.getElementById("passwordGrid").classList.remove("hidden");
    document.getElementById("paginationLateral").classList.remove("hidden");
    selectedPassword = null;
    updatePasswordGrid();
}

// Mudar de página com animação
function changePage(direction) {
    const totalPages = Math.ceil(allPasswords.length / passwordsPerPage);
    const grid = document.getElementById("passwordGrid");

    if (direction === -1) {
        grid.style.transition = 'transform 0.8s ease-in-out';
        grid.style.transform = 'translateX(-200%)';
    } else {
        grid.style.transition = 'transform 0.8s ease-in-out';
        grid.style.transform = 'translateX(200%)';
    }

    setTimeout(() => {
        currentPage = (currentPage + direction + totalPages) % totalPages;
        updatePasswordGrid();
        grid.style.transition = 'none';
        grid.style.transform = direction === -1 ? 'translateX(200%)' : 'translateX(-200%)';

        setTimeout(() => {
            grid.style.transition = 'transform 0.8s ease-in-out';
            grid.style.transform = 'translateX(0)';
        }, 50);
    }, 800);
}

// Criar bolinhas de navegação
function updatePaginationDots() {
    const totalPages = Math.ceil(allPasswords.length / passwordsPerPage);
    const container = document.getElementById("paginationDots");
    container.innerHTML = "";

    for (let i = 0; i < totalPages; i++) {
        const dot = document.createElement("div");
        dot.classList.add("dot");
        if (i === currentPage) dot.classList.add("active");
        dot.addEventListener("click", () => {
            currentPage = i;
            updatePasswordGrid();
        });
        container.appendChild(dot);
    }
}

// Detecta entrada e saída de fullscreen e adiciona/remove classe no body
function checkFullscreen() {
  if (
    document.fullscreenElement ||
    document.webkitFullscreenElement ||
    document.mozFullScreenElement ||
    document.msFullscreenElement
  ) {
    document.body.classList.add('is-fullscreen');
  } else {
    document.body.classList.remove('is-fullscreen');
  }
}

// Corrige detecção de maximização para evitar falsos positivos
function checkMaximized() {
  const widthRatio = window.innerWidth / screen.availWidth;
  const heightRatio = window.innerHeight / screen.availHeight;
  const isMaximized = (widthRatio > 0.95 && heightRatio > 0.95);
  const isDomFullscreen = !!(
    document.fullscreenElement ||
    document.webkitFullscreenElement ||
    document.mozFullScreenElement ||
    document.msFullscreenElement
  );
  if ((isMaximized || isDomFullscreen)) {
    document.body.classList.add('is-fullscreen');
  } else {
    document.body.classList.remove('is-fullscreen');
  }
}

document.addEventListener('fullscreenchange', checkFullscreen);
document.addEventListener('webkitfullscreenchange', checkFullscreen);
document.addEventListener('mozfullscreenchange', checkFullscreen);
document.addEventListener('MSFullscreenChange', checkFullscreen);
window.addEventListener('resize', checkMaximized);
window.addEventListener('DOMContentLoaded', checkMaximized);

// Botão para ativar fullscreen real
window.addEventListener('DOMContentLoaded', function() {
  var btn = document.getElementById('fullscreenBtn');
  if (btn) {
    btn.addEventListener('click', function() {
      var el = document.documentElement;
      if (el.requestFullscreen) {
        el.requestFullscreen();
      } else if (el.webkitRequestFullscreen) {
        el.webkitRequestFullscreen();
      } else if (el.mozRequestFullScreen) {
        el.mozRequestFullScreen();
      } else if (el.msRequestFullscreen) {
        el.msRequestFullscreen();
      }
    });
  }
});

// Inicializar ao carregar
window.onload = () => {
    updatePasswordGrid();
    updatePaginationDots();
};