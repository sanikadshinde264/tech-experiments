import javax.swing.*;
import java.awt.*;

public class SwingScrollPaneDemo {
    public static void main(String[] args) {
        JFrame j1 = new JFrame("Demo");
        j1.setVisible(true);
        j1.setSize(500,500);
        j1.setLayout(new FlowLayout());

        JTextArea ja=new JTextArea(20,20);

        JScrollPane jp=new JScrollPane(ja,JScrollPane.VERTICAL_SCROLLBAR_ALWAYS,JScrollPane.HORIZONTAL_SCROLLBAR_ALWAYS);
        j1.add(jp);
    }
}
