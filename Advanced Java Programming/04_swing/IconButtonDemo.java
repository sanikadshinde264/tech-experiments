import javax.swing.*;
public class IconButtonDemo extends JFrame {
    public static void main(String[] args) {
        JFrame j1=new JFrame("Porsche");

        ImageIcon i1=new ImageIcon("icon.png");
        JButton b=new JButton("button",i1);
        b.setBounds(15,15,300,300);
        JLabel l=new JLabel();
        j1.add(b);
        j1.setLayout(null);
        j1.setSize(500,500);
        j1.setVisible(true);
    }
}
