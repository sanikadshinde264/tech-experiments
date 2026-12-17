import java.awt.event.*;
import java.awt.*;
public class ActionEventDemo extends Frame implements ActionListener{
    TextField tf;
    ActionEventDemo(){
        tf=new TextField();
        tf.setBounds(60,50,170,20);
        Button b=new Button("click me");
        b.setBounds(100,120,80,30);
        b.addActionListener(this);
        add(b);
        add(tf);
        setSize(300,300);
        setLayout(null);
        setVisible(true);
    }

    public static void main(String[] args) {
        ActionEventDemo e1=new ActionEventDemo();
    }

    @Override
    public void actionPerformed(ActionEvent e) {
        tf.setText("welcome..");
    }
}
