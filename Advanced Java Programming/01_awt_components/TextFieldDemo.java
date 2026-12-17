import java.awt.*;
public class TextFieldDemo {
    public static void main(String args[]) {
        Frame f = new Frame("TextField Example");
        Label l1=new Label("Enter your name... ");
        l1.setBounds(60,60,100,100);
        f.add(l1);
        TextField t1 = new TextField();
        t1.setBounds(200, 100, 200, 30);
        f.add(t1);
        Label l2=new Label("Enter your Mobile number..");
        l2.setBounds(40,120,150,100);
        f.add(l2);
        TextField t2 = new TextField();
        t2.setBounds(200, 150, 200, 30);
        f.add(t2);
        f.setSize(400,400);
        f.setLayout(null);
        f.setVisible(true);
    }
}
