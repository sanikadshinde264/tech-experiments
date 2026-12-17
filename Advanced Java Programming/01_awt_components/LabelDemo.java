import java.awt.event.*;
import java.awt.*;
import java.applet.*;

public class LabelDemo extends Frame
{
    public LabelDemo()
    {
        Label l1 = new Label("Username");
        Label l2 = new Label("Password");

        l1.setBounds(50, 100, 100, 30);
        l2.setBounds(50, 150, 100, 30);

        this.add(l1);
        this.add(l2);

        this.setSize(500, 500);

        this.setVisible(true);
    }

    public static void main(String[] args)
    {
        LabelDemo D1=new LabelDemo();
    }
}
