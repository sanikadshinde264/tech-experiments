import javax.swing.*;

public class SwingComboBoxDemo {
    public static void main(String[] args) {
        JFrame j1=new JFrame("COMBO..");
        j1.setVisible(true);
        j1.setSize(500,500);
        j1.setLayout(null);

        String ch[]={"hello","bye","hdka"};
        JComboBox t1=new JComboBox(ch);

        t1.setBounds(50,70,100,80);
        j1.add(t1);
    }
}
