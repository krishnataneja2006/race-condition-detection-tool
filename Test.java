public class Test {
    static int counter = 0;
    static int balance = 0;

    public void increment() {
        counter++;
    }

    public void deposit() {
        balance = balance + 100;
    }

    public void withdraw() {
        balance = balance - 50;
    }

    public void reset() {
        counter = 0;
        balance = 0;
    }
}