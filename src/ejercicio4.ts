class CuentaBancaria {
    constructor(private titular: string, private saldo: number = 0) {
        this.titular = titular;
        this.saldo = saldo;
    }

    depositar(monto: number): void {
        if (monto > 0) {
            this.saldo += monto;
        }
        else {
            console.log("El monto a depositar debe ser positivo.");
        }
    }

    retirar(monto: number): void {
        if (monto > 0 && monto <= this.saldo) {
            this.saldo -= monto;
        }
        else {
            console.log("El monto a retirar debe ser positivo y debe ser igual o menor al saldo en su cuenta.");
        }
    }

    consultarSaldo(): void {
        console.log("Señor(a) " + this.titular + ", su saldo actual es: " + this.saldo);
    }
}

const cuenta = new CuentaBancaria("Maria Juarez", 1000);
cuenta.depositar(450);
cuenta.retirar(200);
cuenta.consultarSaldo();