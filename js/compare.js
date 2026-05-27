//car
let carArr = [];

class Car {
    constructor(nome, preco, alturaCacamba, alturaVeiculo, alturaSolo, capacidadeCarga, motor, potencia, volumeCacamba, roda, image) {
        this.nome = nome;
        this.preco = preco;
        this.alturaCacamba = alturaCacamba;
        this.alturaVeiculo = alturaVeiculo;
        this.alturaSolo = alturaSolo;
        this.capacidadeCarga = capacidadeCarga;
        this.motor = motor;
        this.potencia = potencia;
        this.volumeCacamba = volumeCacamba;
        this.roda = roda;
        this.image = image;
    }
} 

function GetCarArrPosition(arr, carClass) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i].nome === carClass.nome)
            return i;
    }
    return -1;
}

function SetCarToCompare(el, carClass) {
    if (carClass instanceof Car) {       
        if (el.checked) {
            if (carArr.length >= 2) {
                alert("Você só pode selecionar no máximo 2 veículos para comparação.");
                el.checked = false;
                return;
            }
            if (GetCarArrPosition(carArr, carClass) === -1) {
                carArr.push(carClass);
            }
        } else {
            let position = GetCarArrPosition(carArr, carClass);
            if (position !== -1) {
                carArr.splice(position, 1);
            }
        } 
    } else {
        throw "You need set a Car Class";
    }
}

function ShowCompare() {
    if (carArr.length < 2) {
        alert("Precisa marcar 2 carros para apresentar a comparação");
        return;
    }

    UpdateCompareTable();
    document.getElementById("compare").style.display = "block";
}

function HideCompare() {
    document.getElementById("compare").style.display = "none"; 
}

function UpdateCompareTable() {
    for (let i = 0; i < 2; i++) {
        let car = carArr[i];
        if (car) {
            if (document.getElementById(`compare_modelo_${i}`)) document.getElementById(`compare_modelo_${i}`).innerText = car.nome;
            if (document.getElementById(`compare_alturacacamba_${i}`)) document.getElementById(`compare_alturacacamba_${i}`).innerText = car.alturaCacamba;
            if (document.getElementById(`compare_alturaveiculo_${i}`)) document.getElementById(`compare_alturaveiculo_${i}`).innerText = car.alturaVeiculo;
            if (document.getElementById(`compare_alturasolo_${i}`)) document.getElementById(`compare_alturasolo_${i}`).innerText = car.alturaSolo;
            if (document.getElementById(`compare_capacidadecarga_${i}`)) document.getElementById(`compare_capacidadecarga_${i}`).innerText = car.capacidadeCarga;
            if (document.getElementById(`compare_motor_${i}`)) document.getElementById(`compare_motor_${i}`).innerText = car.motor;
            if (document.getElementById(`compare_potencia_${i}`)) document.getElementById(`compare_potencia_${i}`).innerText = car.potencia;
            if (document.getElementById(`compare_volumecacamba_${i}`)) document.getElementById(`compare_volumecacamba_${i}`).innerText = car.volumeCacamba;
            if (document.getElementById(`compare_roda_${i}`)) document.getElementById(`compare_roda_${i}`).innerText = car.roda;
            if (document.getElementById(`compare_preco_${i}`)) document.getElementById(`compare_preco_${i}`).innerText = car.preco;
        }
    }
}