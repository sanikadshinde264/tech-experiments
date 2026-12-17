import javax.swing.*;
import java.awt.*;

public class SwingTextAreaDemo {
    public static void main(String[] args) {
        JFrame j1=new JFrame("Demo");
        j1.setVisible(true);
        j1.setSize(500,500);
        j1.setLayout(null);

        JTextArea t1=new JTextArea(10,10);

        t1.setBounds(60,60,200,100);
        j1.add(t1);
    }
}
