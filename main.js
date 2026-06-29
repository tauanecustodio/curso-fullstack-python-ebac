class Product {
    constructor(title, price, description) {
        if (price < 0) {
            throw new Error('Preço não pode ser negativo')
        }
        this.title = title;
        this.price = price;
        this. description = description;
    }

    applyDiscount(percentage) {
        if (percentage < 0 || percentage > 100) {
            throw new Error ('Discontos precisam estar entre 0 e 100%') 
        }

        this.price -= this.price * (percentage / 100)
        return `Novo preço para '${this.title}': $${this.price.toFixed(2)}`;
    }
    
    increasePrice(percentage) {
        this.price += this.price * (percentage / 100)
        return `Novo preço para '${this.title}': $${this.price.toFixed(2)}`;
    }

    getDetails() {
        return `
            title: ${this.title};
            price: ${this.price};
            description: ${this.description};
        `
    }
}

class Book extends Product {
    constructor(title, price, description,author, publisher, pages) {
        super(title, price, description);
        this.author = author;
        this.publisher = publisher;
        this.pages = pages;
    }

    getDetails() {
        return `
            ${super.getDetails()}
            author: ${this.author};
            publisher: ${this.publisher};
            pages: ${this.pages};
        `
    }
}

class Clothing extends Product {
    constructor(title, price, description, size, color, material) {
        super(title, price, description);
        this.size = size;
        this. color = color;
        this.material = material;
    }

    getDetails() {
        return `
            ${super.getDetails()}
            size: ${this.size};
            color: ${this.color};
            material: ${this.material};
        `
    }
}

const livro1 = new Book('O Senhor dos Anéis', 89.90, 'Trilogia épica de fantasia', 'J.R.R. Tolkien', 'Martins Fontes', 1200);
const livro2 = new Book('1984', 34.99, 'Distopia clássica', 'George Orwell', 'Companhia das Letras', 416);

const roupa1 = new Clothing('Camiseta Básica', 49.99, 'Camiseta de algodão fio 30.1', 'G', 'Preta', 'Algodão');
const roupa2 = new Clothing('Jaqueta Jeans', 179.90, 'Jaqueta jeans com lavagem escura', 'M', 'Azul Escuro', 'Jeans');

// testes 

console.log(livro1.author)
console.log(livro2.author)

console.log(livro1.getDetails())
console.log(livro2.getDetails())
console.log(roupa1.getDetails())
console.log(roupa2.getDetails())

console.log(livro2.applyDiscount(20))
console.log(roupa1.applyDiscount(15))
console.log(livro1.increasePrice(30))