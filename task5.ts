
interface Animal {
    name: string;
    makeSound(): string;

}

class Dog implements Animal {
    name: string;
     constructor(name: string) {
        this.name = name;
     }
    makeSound(): string {
        return " Woof Woof";
    }
}

const dog = new Dog("Tommy");

console.log(dog.name);     
console.log(dog.makeSound());  