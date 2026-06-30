function getRandom(min, max) {
    return Math.random() * (max - min) + min;
}

const elTemp = document.getElementById('val-temp');
const valContainerTemp = elTemp.parentElement;
const statusTemp = document.getElementById('status-temp');

const elLum = document.getElementById('val-lum');
const valContainerLum = elLum.parentElement;
const statusLum = document.getElementById('status-lum');

const elMov = document.getElementById('val-mov');
const statusMov = document.getElementById('status-mov');

const elInt = document.getElementById('val-int');
const valContainerInt = elInt.parentElement;

// !--mudança humana--!
const elNovo = document.getElementById('val-novo');
const statusNovo = document.getElementById('status-novo');

const alertContainer = document.getElementById('alert-container');

let isAlertActive = false;

function updateDashboard() {
    let hasAlert = false;
    let alertMessages = [];

    // !--mudança humana--!
    let temp = getRandom(18, 38).toFixed(1);
    
    elTemp.innerText = temp;
    valContainerTemp.className = 'value';
    statusTemp.className = 'status';
    
    // !--mudança humana--!
    if (temp >= 32) {
        statusTemp.innerText = 'Crítico';
        statusTemp.classList.add('danger');
        valContainerTemp.classList.add('danger');
        hasAlert = true;
        alertMessages.push('⚠️ Temperatura excessiva detetada!');
    } else if (temp > 28) {
        statusTemp.innerText = 'Elevado';
        statusTemp.classList.add('warning');
        valContainerTemp.classList.add('warning');
    } else {
        // !--mudança humana--!
        statusTemp.innerText = 'Ideal';
        
        statusTemp.classList.add('success');
        valContainerTemp.classList.add('success');
    }

    let lum = Math.floor(getRandom(50, 950));
    elLum.innerText = lum;
    valContainerLum.className = 'value';
    statusLum.className = 'status';

    // !--mudança humana--!
    if (lum < 200) {
        statusLum.innerText = 'Escuro';
        statusLum.classList.add('warning');
        valContainerLum.classList.add('warning');
    } else if (lum > 800) {
        statusLum.innerText = 'Muito Forte';
        statusLum.classList.add('warning');
        valContainerLum.classList.add('warning');
    } else {
        statusLum.innerText = 'Adequada';
        statusLum.classList.add('success');
        valContainerLum.classList.add('success');
    }

    // !--mudança humana--!
    let isMoving = Math.random() < 0.4;
    
    elMov.className = 'value';
    statusMov.className = 'status';

    if (isMoving) {
        elMov.innerText = 'Detetado';
        elMov.classList.add('success');
        statusMov.innerText = 'Em atividade';
        statusMov.classList.add('success');
    } else {
        elMov.innerText = 'Inativo';
        elMov.classList.add('text-muted');
        statusMov.innerText = 'Sem atividade';
    }

    let maxPeople = isMoving ? 15 : 5;
    let interaction = Math.floor(getRandom(0, maxPeople));
    elInt.innerText = interaction;
    valContainerInt.className = 'value';
    
    if (interaction > 0) {
        // !--mudança humana--!
        valContainerInt.classList.add('success');
    }

    // !--mudança humana--!
    let valorNovo = Math.floor(getRandom(0, 100)); 
    elNovo.innerText = valorNovo;
    statusNovo.className = 'status';
    
    // !--mudança humana--!
    if (valorNovo > 80) {
        statusNovo.innerText = 'Alto';
        statusNovo.classList.add('warning');
    } else {
        statusNovo.innerText = 'Normal';
        statusNovo.classList.add('success');
    }

    if (hasAlert) {
        showAlert(alertMessages.join(' | '), 'danger');
        isAlertActive = true;
    } else {
        if (isAlertActive) {
            clearAlert();
            isAlertActive = false;
        }
    }
}

function showAlert(message, type) {
    if (alertContainer.innerText !== message) {
        alertContainer.innerHTML = `<div class="alert ${type}">${message}</div>`;
    }
}

function clearAlert() {
    alertContainer.innerHTML = '';
}

document.addEventListener('DOMContentLoaded', () => {
    updateDashboard();
    
    // !--mudança humana--!
    setInterval(updateDashboard, 2000);
});
