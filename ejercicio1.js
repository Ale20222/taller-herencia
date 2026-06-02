export class Empleado {
    constructor(nombre, cargo, salario) {
        this.nombre = nombre;
        this.cargo = cargo;
        this.salario = salario;
        this.activo = true;
    }   

    presentarse() {
        return `Hola, soy ${this.nombre} y mi cargo es ${this.cargo}`;
    }   

    calcularSalarioAnual() {
        return this.salario * 12;
    }

    desactivar() {
        this.activo = false;
        return `El empleado ${this.nombre} fue desactivado`;
    }

    info() {
        return `Nombre: ${this.nombre}, Cargo: ${this.cargo}, Salario mensual: ${this.salario}, Activo: ${this.activo}`;
    }      
}

const empleado1 = new Empleado("Alejandra", "DesarrolladoraJunior", 4500000);
//console.log(empleado1.presentarse());
//console.log("Salario anual:", empleado1.calcularSalarioAnual());
//console.log(empleado1.info());

const empleado2 = new Empleado("Juan", "DesarrolladorSenior", 8500000);
//console.log(empleado2.presentarse());
//console.log("Salario anual:", empleado2.calcularSalarioAnual());
//console.log(empleado2.info());

const empleado3 = new Empleado("Sofia", "Gerente de Proyectos", 12000000);
//console.log(empleado3.presentarse());
//console.log("Salario anual:", empleado3.calcularSalarioAnual());
//console.log(empleado3.info());

const empleado4 = new Empleado("Maria", "Diseñadora", 6500000);
//console.log(empleado4.presentarse());
//console.log("Salario anual:", empleado4.calcularSalarioAnual());
//console.log(empleado4.info());

class Lider extends Empleado {
    constructor(nombre, salario, equipo) {
        super (nombre, "Lider de equipo", salario);
        this.equipo = equipo;
    }

    presentarEquipo() {
        return `El equipo de ${this.nombre} está compuesto por: ${this.equipo.join(", ")}`;
    }
    
    agregarMiembro(miembro) {
        this.equipo.push(miembro);
        return `El miembro ${miembro} fue agregado al equipo de ${this.nombre}`;
    } 
    info() {
    return `Nombre: ${this.nombre} Cargo: ${this.cargo} Salario mensual: $${this.salario} Activo: ${this.activo} Personas en el equipo: ${this.equipo.length}`;
  }
}

const lider1 = new Lider("Laura", 15000000, [empleado1.nombre, empleado2.nombre]);
const lider2 = new Lider("Sebastian", 18000000, [empleado3.nombre, empleado4.nombre]);

//console.log(lider1.nombre);
//console.log(lider1.salario);
//console.log(lider1.equipo);

//console.log(lider2.nombre);
//console.log(lider2.salario);
//console.log(lider2.equipo);

const costosMensuales = empleado1.salario + empleado2.salario + lider1.salario + lider2.salario;
//console.log("Costo total mensual:", costosMensuales);

const costoAnual = costosMensuales * 12;
//console.log("Costo total anual:", costoAnual);

//console.log(empleado1.desactivar());
//console.log(empleado1.info());

//console.log(lider1.info());
//console.log(lider1.presentarEquipo());

console.log(lider2.info());
console.log(lider2.presentarEquipo());
