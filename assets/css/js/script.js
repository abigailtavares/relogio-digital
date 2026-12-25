const horas = document.getElementById('horas');
const minutos = document.getElementById('minutos');
const segundos = document.getElementById('segundos');
const formato = document.getElementById('formato');
const alternar = document.getElementById('alternar'); 

let formato24h = true;

function atualizarRelogio(){
    const dataAtual = new Date();

    let hr = dataAtual.getHours();
    let min = dataAtual.getMinutes();
    let sec = dataAtual.getSeconds();

    let periodo = '';

    if (!formato24h) {
        periodo = hr >= 12 ? 'PM' : 'AM';
        hr = hr % 12 || 12; 
    }   

   
    horas.textContent = String(hr).padStart(2, '0');
    minutos.textContent = String(min).padStart(2, '0');
    segundos.textContent = String(sec).padStart(2, '0');

    formato.textContent = formato24h ? '24H' : periodo;

} 
alternar.addEventListener('click', () => {
    formato24h = !formato24h;
    atualizarRelogio();
});
atualizarRelogio();

setInterval(atualizarRelogio, 1000);