import java.awt.*;
import java.awt.event.*;

public class FlowLayoutAlignmentDemo extends Frame {
    public FlowLayoutAlignmentDemo() {
        FlowLayout f1 = new FlowLayout(FlowLayout.LEFT, 15, 15);
        this.setLayout(f1);

        Button b1 = new Button("First");
        this.add(b1);

        Button b2 = new Button("Second");
        this.add(b2);

        Button b3 = new Button("Third");
        this.add(b3);

        Button b4 = new Button("Fourth");
        this.add(b4);

        Button b5 = new Button("Fifth");
        this.add(b5);

        Button b7 = new Button("Sixth");
        this.add(b7);

        Button b8 = new Button("Seventh");
        this.add(b8);

        Button b9 = new Button("Eighth");
        this.add(b9);

        Button b10 = new Button("Ninth");
        this.add(b10);

        Button b11 = new Button("Tenth");
        this.add(b11);

        Button b13 = new Button("Eleven");
        this.add(b13);

        this.setBackground(Color.ORANGE);
        this.setTitle("Flow Layout");
        this.setSize(500, 500);
        this.setVisible(true);
    }

    public static void main(String[] args) {
        new FlowLayoutAlignmentDemo();
    }
}
