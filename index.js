class hero {

    constructor(name, age, tipe) {

        this.name = name
        this.age = age
        this.tipe = tipe
    }

    atacar() {
        let ataque;

        if (this.tipe === "mago") {
            ataque = "magia"
        } else if (this.tipe === "guerreiro") {
            ataque = "espada"
        } else if (this.tipe === "monge") {
            ataque = "artes marciais"
        } else {
            ataque = "shuriken"
        }
        console.log(`O ${this.tipe} atacou usando ${ataque}`)

    }
}


const hero1 = new hero("Bernardo", 17, "Ninja")
hero1.atacar();