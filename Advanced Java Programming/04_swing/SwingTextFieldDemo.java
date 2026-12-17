import javax.swing.*;
import java.awt.*;

public class SwingTextFieldDemo {
    public static void main(String[] args) {
        JFrame j1=new JFrame("Textfield..");
        j1.setVisible(true);
        j1.setSize(500,500);
        j1.setLayout(null);

        JTextField t1=new JTextField();
        t1.setBounds(60,60,70,20);
        j1.add(t1);
    }
}
