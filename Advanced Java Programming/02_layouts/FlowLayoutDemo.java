import java.awt.*;

public class FlowLayoutDemo extends Frame {
    public FlowLayoutDemo() {
        this.setLayout(new FlowLayout());

        Label L1 = new Label("Enter User ID:");
        TextField TF1 = new TextField("This is a text box", 20);
        Label L2 = new Label("Enter Password:");
        TextField TF2 = new TextField(10);
        Checkbox ch1 = new Checkbox("Pizza");
        Checkbox ch2 = new Checkbox("Burger");

        this.setBounds(80,80,100,50);

        this.add(L1);
        this.add(TF1);
        this.add(L2);
        this.add(TF2);
        this.add(ch1);
        this.add(ch2);

        this.setSize(500, 500);
        this.setVisible(true);
    }

    public static void main(String[] args) {
        new FlowLayoutDemo();
    }
}
