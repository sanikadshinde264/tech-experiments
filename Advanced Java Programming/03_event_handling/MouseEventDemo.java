import java.awt.*;
import java.awt.event.*;
public class MouseEventDemo extends Frame implements MouseMotionListener{
    MouseEventDemo(){
        addMouseMotionListener(this);
        setSize(300,300);
        setLayout(null);
        setVisible(true);
    }

    public static void main(String[] args) {
        new MouseEventDemo();
    }

    @Override
    public void mouseDragged(MouseEvent e) {
        Graphics g=getGraphics();
        g.setColor(Color.BLUE);
        g.fillOval(e.getX(), e.getY(), 10, 10);
    }

    @Override
    public void mouseMoved(MouseEvent e) {
        // Not needed for drawing
    }
}
