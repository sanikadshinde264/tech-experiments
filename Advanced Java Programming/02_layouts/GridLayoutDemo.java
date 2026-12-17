import java.awt.*;
import java.io.*;

class GridLayoutDemo extends Frame {
    public static void main(String args[]) {
        GridLayoutDemo gd = new GridLayoutDemo();
        GridLayout gl = new GridLayout(3, 3, 20, 20);
        gd.setLayout(gl);
        gd.setVisible(true);
        gd.setSize(500, 500);
    }

    public GridLayoutDemo() {
        Button b1 = new Button("1");
        Button b2 = new Button("2");
        Button b3 = new Button("3");
        Button b4 = new Button("4");
        Button b5 = new Button("5");
        Button b6 = new Button("6");
        Button b7 = new Button("7");
        Button b8 = new Button("8");
        Button b9 = new Button("9");
        b5.setBackground(Color.PINK);
        b3.setBackground(Color.BLACK);
        b3.setForeground(Color.WHITE);

        this.add(b1);
        this.add(b2);
        this.add(b3);
        this.add(b4);
        this.add(b5);
        this.add(b6);
        this.add(b7);
        this.add(b8);
        this.add(b9);
    }
}
