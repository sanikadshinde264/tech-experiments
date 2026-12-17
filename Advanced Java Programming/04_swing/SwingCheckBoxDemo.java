import javax.swing.*;
public class SwingCheckBoxDemo {
    public static void main(String[] args) {
        JFrame j1 = new JFrame("Demo");
        j1.setVisible(true);
        j1.setSize(500,500);
        j1.setLayout(null);

        JCheckBox c1 = new JCheckBox("sit");
        JCheckBox c2=new JCheckBox("dkte");

        c1.setBounds(100,50,70,30);
        j1.add(c1);
        c2.setBounds(100,90,70,30);
        j1.add(c2);
    }
}
