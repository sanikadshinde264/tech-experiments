import java.awt.*;
import java.awt.event.*;

public class KeyEventDemo extends Frame implements KeyListener{
    Label l;
    TextArea area;
    KeyEventDemo(){
        l=new Label();
        l.setBounds(20, 50, 100, 20);
        area=new TextArea();
        area.setBounds(20,80,300,300);
        area.addKeyListener(this);
        add(l);
        add(area)
        ;setSize(400,400);
        setLayout(null);
        setVisible(true);
    }
    public static void main(String[] args) {
        new KeyEventDemo();
    }

    @Override
    public void keyTyped(KeyEvent ke) {
        l.setText("key pressed");
    }

    @Override
    public void keyPressed(KeyEvent e) {
        l.setText("key pressed");
    }

    @Override
    public void keyReleased(KeyEvent e) {
        l.setText("key released");
    }
}
