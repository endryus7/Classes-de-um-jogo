/*
# 3️⃣ Escrevendo as classes de um Jogo

**O Que deve ser utilizado**

- Variáveis
- Operadores
- Laços de repetição
- Estruturas de decisões
- Funções
- Classes e Objetos

## Objetivo:

Crie uma classe generica que represente um herói de uma aventura e que possua as seguintes propriedades:

- nome
- idade
- tipo (ex: guerreiro, mago, monge, ninja )

além disso, deve ter um método chamado atacar que deve atender os seguientes requisitos:

- exibir a mensagem: "o {tipo} atacou usando {ataque}")
- aonde o {tipo} deve ser concatenando o tipo que está na propriedade da classe
- e no {ataque} deve seguir uma descrição diferente conforme o tipo, seguindo a tabela abaixo:

se mago -> no ataque exibir (usou magia)
se guerreiro -> no ataque exibir (usou espada)
se monge -> no ataque exibir (usou artes marciais)
se ninja -> no ataque exibir (usou shuriken)

## Saída

Ao final deve se exibir uma mensagem:

- "o {tipo} atacou usando {ataque}"
  ex: mago atacou usando magia
  guerreiro atacou usando espada
*/

class hero {
    constructor(name, age, type) {
        this.name = name,
        this.age = age,
        this.type = type
    }

    attack() {
        let attack;        
        if (this.type === 'mago') {
            attack = 'magia'
        } else if (this.type === 'guerreiro') {
            attack = 'espada'
        } else if (this.type === 'monge') {
            attack = 'artes marciais'
        } else if (this.type === 'ninja') {
            attack = 'shuriken'
        } 

        console.log(`O ${this.type} atacou usando ${attack}`)
    }
}

let mago = new hero('Endryus', 24, 'mago')
let guerreiro = new hero('José', 20, 'guerreiro')
let monge = new hero('Lorenzo', 24, 'monge')
let ninja = new hero('João', 19, 'ninja')

mago.attack()
guerreiro.attack()
monge.attack()
ninja.attack()
