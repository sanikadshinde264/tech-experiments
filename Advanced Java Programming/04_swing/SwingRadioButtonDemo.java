import javax.swing.*;
public class SwingRadioButtonDemo {
    public static void main(String[] args) {
        JFrame j1 = new JFrame("Demo");
        j1.setVisible(true);
        j1.setSize(500,500);
        j1.setLayout(null);

        JRadioButton c1 = new JRadioButton("male");
        JRadioButton c2=new JRadioButton("female");
        ButtonGroup bg=new ButtonGroup();
        bg.add(c1);
        bg.add(c2);

        c1.setBounds(100,50,70,30);
        j1.add(c1);
        c2.setBounds(100,90,70,30);
        j1.add(c2);
    }
}
