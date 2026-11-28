// src/Static.ts

export class TestClass {
    // 1. Публичное поле экземпляра
    public counter: number = 0;

    // 2. Публичное статическое поле (общее для всех экземпляров)
    public static counterStatic: number = 0;

    // 3. Статический метод, возвращающий число π
    public static PI(): number {
        return Math.PI;
    }

    // 4. Статический метод округления вверх
    public static ceil(value: number): number {
        return Math.ceil(value);
    }
}