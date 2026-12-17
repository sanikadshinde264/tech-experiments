import javax.swing.*;

public class TabbedPaneDemo
{
    TabbedPaneDemo(){
        JFrame jf = new JFrame();
        JTabbedPane jtp = new JTabbedPane();
        JPanel p1 = new JPanel();
        JLabel l = new JLabel("Welcome...");
        p1.add(l);
        jtp.add("First Tab",p1);
        JPanel p2 = new JPanel();
        JTextField t = new JTextField();
        p2.add(t);
        jtp.add("Second Tab",p2);
        jf.add(jtp);
        jf.setSize(500,500);
        jf.setVisible(true);
        jf.setLayout(null);
    }
    public static void main(String[] args) {
        new TabbedPaneDemo();
    }
}
