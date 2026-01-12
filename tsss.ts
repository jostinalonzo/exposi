// product
class Computer {
    cpu?: string;
    ram?: string;
    gpu?: string;
    storage?: string;
    powerSupply?: string;

    showSpecs() {
        console.log("=== ESPECIFICACIONES DE LA COMPUTADORA ===");
        console.log("CPU:", this.cpu);
        console.log("RAM:", this.ram);
        console.log("GPU:", this.gpu);
        console.log("Almacenamiento:", this.storage);
        console.log("Fuente de poder:", this.powerSupply);
        console.log("===========================================");
    }
}

// Builder interface
interface ComputerBuilder {
    reset(): void;
    setCPU(): void;
    setRAM(): void;
    setGPU(): void;
    setStorage(): void;
    setPowerSupply(): void;
    getResult(): Computer;
}

// ConcreteBuilder #1 (Computadora gamer)
class GamingComputerBuilder implements ComputerBuilder {
    private computer: Computer;

    constructor() {
        this.computer = new Computer();
    }

    reset(): void {
        this.computer = new Computer();
    }

    setCPU(): void {
        this.computer.cpu = "Intel i9 14900K";
    }

    setRAM(): void {
        this.computer.ram = "32GB DDR5";
    }

    setGPU(): void {
        this.computer.gpu = "NVIDIA RTX 4090";
    }

    setStorage(): void {
        this.computer.storage = "2TB SSD NVMe";
    }

    setPowerSupply(): void {
        this.computer.powerSupply = "1000W 80+ Platinum";
    }

    getResult(): Computer {
        return this.computer;
    }
}

// ConcreteBuilder #2 (Computadora de oficina)
class OfficeComputerBuilder implements ComputerBuilder {
    private computer: Computer;

    constructor() {
        this.computer = new Computer();
    }

    reset(): void {
        this.computer = new Computer();
    }

    setCPU(): void {
        this.computer.cpu = "Intel i3 12100";
    }

    setRAM(): void {
        this.computer.ram = "8GB DDR4";
    }

    setGPU(): void {
        this.computer.gpu = "Integrada Intel UHD";
    }

    setStorage(): void {
        this.computer.storage = "500GB SSD";
    }

    setPowerSupply(): void {
        this.computer.powerSupply = "450W 80+ Bronze";
    }

    getResult(): Computer {
        return this.computer;
    }
}

// Director
class Director {
    buildFullComputer(builder: ComputerBuilder) {
        builder.reset();
        builder.setCPU();
        builder.setRAM();
        builder.setGPU();
        builder.setStorage();
        builder.setPowerSupply();
    }
}

// Cliente
const director = new Director();

// Crear PC Gamer
const gamingBuilder = new GamingComputerBuilder();
director.buildFullComputer(gamingBuilder);
const gamingPC = gamingBuilder.getResult();
gamingPC.showSpecs();

// Crear PC de Oficina
const officeBuilder = new OfficeComputerBuilder();
director.buildFullComputer(officeBuilder);
const officePC = officeBuilder.getResult();
officePC.showSpecs();
