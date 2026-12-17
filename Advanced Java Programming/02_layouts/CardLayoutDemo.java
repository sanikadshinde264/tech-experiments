import java.awt.*;
import java.awt.event.*;
class CardLayoutDemo implements ActionListener
{
    Button b1,b2,b3,b4;
    CardLayout c1;
    Frame f;
    CardLayoutDemo()
    {
        f=new Frame();
        c1=new CardLayout();
        f.setLayout(c1);
        b1=new Button("ok");
        b2=new Button("hi");
        b3=new Button("hello");
        b4=new Button("bye");

        b1.addActionListener(this);
        b2.addActionListener(this);
        b3.addActionListener(this);
        b4.addActionListener(this);

        f.add(b1);
        f.add(b2);
        f.add(b3);
        f.add(b4);
        f.setSize(100,100);
        f.setVisible(true);
    }
    public void actionPerformed(ActionEvent e)
    {
        c1.next(f);
    }
    public static void main(String args [])
    {
        CardLayoutDemo obj=new CardLayoutDemo();
    }
}
