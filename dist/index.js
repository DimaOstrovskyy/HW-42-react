"use strict";
class Key {
    constructor() {
        this.signature = Math.random();
    }
    getSignature() {
        return this.signature;
    }
}
class Person {
    constructor(key) {
        this.key = key;
    }
    getKey() {
        return this.key;
    }
}
class House {
    constructor(key) {
        this.door = false;
        this.tenants = [];
        this.key = key;
    }
    comeIn(person) {
        if (this.door) {
            this.tenants.push(person);
            console.log('Мешканець зайшов у будинок');
        }
        else {
            console.log('Двері зачинені');
        }
    }
}
class MyHouse extends House {
    openDoor(key) {
        if (this.key.getSignature() === key.getSignature()) {
            this.door = true;
            console.log('Двері відчинені');
        }
        else {
            console.log('Неправильний ключ');
        }
    }
}
const key = new Key();
const house = new MyHouse(key);
const person = new Person(key);
house.openDoor(person.getKey());
house.comeIn(person);
//# sourceMappingURL=index.js.map